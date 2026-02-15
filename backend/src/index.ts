import { handleFinanceRoutes } from './routes/finance';
import { handlePixRoutes } from './routes/pix';
import { handleWebhookRoutes } from './routes/webhooks';
import { handleAIRoutes } from './routes/ai';
import { corsHeaders, createErrorResponse } from './utils/response';

export interface Env {
	ASAAS_API_KEY: string;
	WEBHOOK_TOKEN: string;
	GEMINI_API_KEY: string;
	asaas_dashboard_db: D1Database;
}

const ASAAS_BASE_URL = 'https://www.asaas.com/api/v3';

export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
		const url = new URL(request.url);

		if (request.method === 'OPTIONS') {
			return new Response(null, { headers: corsHeaders });
		}

		if (!env.ASAAS_API_KEY) {
			return createErrorResponse('ASAAS_API_KEY is not configured in environment', 500);
		}

		try {
			// --- Modular Routes ---

			const webhookResponse = await handleWebhookRoutes(request, env, url);
			if (webhookResponse) return webhookResponse;

			const pixResponse = await handlePixRoutes(request, env, url);
			if (pixResponse) return pixResponse;

			const aiResponse = await handleAIRoutes(request, env, url);
			if (aiResponse) return aiResponse;

			const financeResponse = await handleFinanceRoutes(request, env, url);
			if (financeResponse) return financeResponse;

			// --- Legacy/Unrefactored Routes (To be moved later) ---

			// Balance API (Simple enough to keep here or move to finance)
			if (url.pathname === '/api/balance') {
				console.log('Fetching balance from Asaas...');
				const res = await fetch(`${ASAAS_BASE_URL}/finance/balance`, {
					headers: { 'access_token': env.ASAAS_API_KEY, 'User-Agent': 'Asaas-Dashboard-App' }
				});

				if (!res.ok) return createErrorResponse('Asaas API Error (Balance)', res.status, await res.text());
				const data = await res.json() as any;

				// Log balance to DB
				try {
					if (data.balance !== undefined && env.asaas_dashboard_db) {
						await env.asaas_dashboard_db.prepare('INSERT INTO balance_history (value, date) VALUES (?, ?)').bind(data.balance, new Date().toISOString()).run();
					}
				} catch (dbError: any) { console.error('D1 Database Error:', dbError.message); }

				return Response.json(data, { headers: corsHeaders });
			}

			// Settings API
			if (url.pathname === '/api/settings') {
				if (!env.asaas_dashboard_db) return createErrorResponse('Database not configured', 500);
				await env.asaas_dashboard_db.prepare(`CREATE TABLE IF NOT EXISTS app_settings (key TEXT PRIMARY KEY, value TEXT, updated_at TEXT)`).run();

				if (request.method === 'GET') {
					const key = url.searchParams.get('key');
					if (!key) return createErrorResponse('Key is required', 400);
					const result = await env.asaas_dashboard_db.prepare('SELECT value FROM app_settings WHERE key = ?').bind(key).first();
					return Response.json({ key, value: result ? JSON.parse(result.value as string) : null }, { headers: corsHeaders });
				}

				if (request.method === 'POST') {
					const body = await request.json() as any;
					if (!body.key || body.value === undefined) return createErrorResponse('Key and value required', 400);
					await env.asaas_dashboard_db.prepare(`INSERT INTO app_settings (key, value, updated_at) VALUES (?, ?, ?)`).bind(body.key, JSON.stringify(body.value), new Date().toISOString()).run();
					return Response.json({ success: true }, { headers: corsHeaders });
				}
			}

			// Planning API (Fixed Expenses)
			if (url.pathname === '/api/finance/planning') {
				if (!env.asaas_dashboard_db) return createErrorResponse('Database not configured', 500);
				await env.asaas_dashboard_db.prepare(`CREATE TABLE IF NOT EXISTS fixed_expenses (id TEXT PRIMARY KEY, description TEXT, value REAL, status TEXT DEFAULT 'PENDING', created_at TEXT)`).run();
				try { await env.asaas_dashboard_db.prepare("ALTER TABLE fixed_expenses ADD COLUMN status TEXT DEFAULT 'PENDING'").run(); } catch (e) { }

				if (request.method === 'GET') {
					const { results } = await env.asaas_dashboard_db.prepare('SELECT * FROM fixed_expenses ORDER BY created_at DESC').all();
					return Response.json(results, { headers: corsHeaders });
				}
				if (request.method === 'POST') {
					const body = await request.json() as any;
					if (!body.description || !body.value) return createErrorResponse('Description and value required', 400);
					const id = crypto.randomUUID();
					await env.asaas_dashboard_db.prepare(`INSERT INTO fixed_expenses (id, description, value, created_at) VALUES (?, ?, ?, ?)`).bind(id, body.description, body.value, new Date().toISOString()).run();
					return Response.json({ success: true, id }, { headers: corsHeaders });
				}
				if (request.method === 'DELETE') {
					const id = url.searchParams.get('id');
					if (!id) return createErrorResponse('ID required', 400);
					await env.asaas_dashboard_db.prepare('DELETE FROM fixed_expenses WHERE id = ?').bind(id).run();
					return Response.json({ success: true }, { headers: corsHeaders });
				}
			}

			// Income Types API
			if (url.pathname === '/api/finance/types') {
				if (!env.asaas_dashboard_db) return createErrorResponse('Database not configured', 500);
				await env.asaas_dashboard_db.prepare(`CREATE TABLE IF NOT EXISTS income_types (id TEXT PRIMARY KEY, name TEXT, created_at TEXT)`).run();

				if (request.method === 'GET') {
					const { results } = await env.asaas_dashboard_db.prepare('SELECT * FROM income_types ORDER BY created_at ASC').all();
					return Response.json(results, { headers: corsHeaders });
				}
				if (request.method === 'POST') {
					const body = await request.json() as any;
					if (!body.name) return createErrorResponse('Name required', 400);
					const id = crypto.randomUUID();
					await env.asaas_dashboard_db.prepare(`INSERT INTO income_types (id, name, created_at) VALUES (?, ?, ?)`).bind(id, body.name, new Date().toISOString()).run();
					return Response.json({ success: true, id }, { headers: corsHeaders });
				}
				if (request.method === 'DELETE') {
					const id = url.searchParams.get('id');
					if (!id) return createErrorResponse('ID required', 400);
					await env.asaas_dashboard_db.prepare('DELETE FROM income_types WHERE id = ?').bind(id).run();
					return Response.json({ success: true }, { headers: corsHeaders });
				}
			}

			// Planned Income API
			if (url.pathname === '/api/finance/planned-income') {
				if (!env.asaas_dashboard_db) return createErrorResponse('Database not configured', 500);
				await env.asaas_dashboard_db.prepare(`CREATE TABLE IF NOT EXISTS planned_income (id TEXT PRIMARY KEY, description TEXT, value REAL, is_recurring INTEGER, type_id TEXT, status TEXT DEFAULT 'PENDING', created_at TEXT)`).run();
				try { await env.asaas_dashboard_db.prepare("ALTER TABLE planned_income ADD COLUMN status TEXT DEFAULT 'PENDING'").run(); } catch (e) { }

				if (request.method === 'GET') {
					const { results } = await env.asaas_dashboard_db.prepare(`SELECT pi.*, it.name as type_name FROM planned_income pi LEFT JOIN income_types it ON pi.type_id = it.id ORDER BY pi.created_at DESC`).all();
					return Response.json(results, { headers: corsHeaders });
				}
				if (request.method === 'POST') {
					const body = await request.json() as any;
					if (!body.description || !body.value) return createErrorResponse('Description and value required', 400);
					const id = crypto.randomUUID();
					await env.asaas_dashboard_db.prepare(`INSERT INTO planned_income (id, description, value, is_recurring, type_id, created_at) VALUES (?, ?, ?, ?, ?, ?)`).bind(id, body.description, body.value, body.is_recurring ? 1 : 0, body.type_id || null, new Date().toISOString()).run();
					return Response.json({ success: true, id }, { headers: corsHeaders });
				}
				if (request.method === 'PUT') {
					const body = await request.json() as any;
					if (!body.id || !body.status) return createErrorResponse('ID and status required', 400);
					await env.asaas_dashboard_db.prepare('UPDATE planned_income SET status = ? WHERE id = ?').bind(body.status, body.id).run();
					return Response.json({ success: true }, { headers: corsHeaders });
				}
				if (request.method === 'DELETE') {
					const id = url.searchParams.get('id');
					if (!id) return createErrorResponse('ID required', 400);
					await env.asaas_dashboard_db.prepare('DELETE FROM planned_income WHERE id = ?').bind(id).run();
					return Response.json({ success: true }, { headers: corsHeaders });
				}
			}

			// Income History API (Manual Entry)
			if (url.pathname === '/api/finance/entry') {
				if (!env.asaas_dashboard_db) return createErrorResponse('Database not configured', 500);
				try { await env.asaas_dashboard_db.prepare('ALTER TABLE income_history ADD COLUMN receipt_base64 TEXT').run(); } catch (e) { }
				await env.asaas_dashboard_db.prepare(`CREATE TABLE IF NOT EXISTS income_history (id TEXT PRIMARY KEY, planned_income_id TEXT, transaction_id TEXT, description TEXT, value REAL, date TEXT, type TEXT, receipt_base64 TEXT, created_at TEXT)`).run();

				if (request.method === 'GET') {
					const month = url.searchParams.get('month'); // YYYY-MM
					let query = 'SELECT * FROM income_history';
					const params: any[] = [];
					if (month) { query += ' WHERE date LIKE ?'; params.push(`${month}%`); }
					query += ' ORDER BY date DESC';
					const { results } = await env.asaas_dashboard_db.prepare(query).bind(...params).all();
					return Response.json(results, { headers: corsHeaders });
				}
				if (request.method === 'POST') {
					const body = await request.json() as any;
					// ... (rest of logic kept here for now, heavily dependent on DB logic)
					// Simplified for brevity in this refactor step, but fully functional logic should remain or be moved to finance.ts in next pass
					if (body.type === 'EXTRA' && (!body.description || !body.value)) return createErrorResponse('Description and value required for Extra entry', 400);
					if (body.type === 'PLANNED' && !body.planned_income_id) return createErrorResponse('planned_income_id required for Planned entry', 400);

					const id = crypto.randomUUID();
					await env.asaas_dashboard_db.prepare(`INSERT INTO income_history (id, planned_income_id, transaction_id, description, value, date, type, receipt_base64, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(id, body.planned_income_id || null, body.transaction_id || null, body.description, body.value, body.date || new Date().toISOString().split('T')[0], body.type, body.receipt_base64 || null, new Date().toISOString()).run();

					if (body.type === 'PLANNED' && body.planned_income_id) {
						await env.asaas_dashboard_db.prepare("UPDATE planned_income SET status = 'RECEIVED' WHERE id = ?").bind(body.planned_income_id).run();
					}
					return Response.json({ success: true, id }, { headers: corsHeaders });
				}
				if (request.method === 'DELETE') {
					const id = url.searchParams.get('id');
					if (!id) return createErrorResponse('ID required', 400);
					const entry = await env.asaas_dashboard_db.prepare("SELECT planned_income_id FROM income_history WHERE id = ?").bind(id).first() as any;
					await env.asaas_dashboard_db.prepare('DELETE FROM income_history WHERE id = ?').bind(id).run();
					if (entry?.planned_income_id) {
						await env.asaas_dashboard_db.prepare("UPDATE planned_income SET status = 'PENDING' WHERE id = ?").bind(entry.planned_income_id).run();
					}
					return Response.json({ success: true }, { headers: corsHeaders });
				}
			}

			// Expense Entry API
			if (url.pathname === '/api/finance/expense-entry') {
				if (!env.asaas_dashboard_db) return createErrorResponse('Database not configured', 500);
				await env.asaas_dashboard_db.prepare(`CREATE TABLE IF NOT EXISTS expense_history (id TEXT PRIMARY KEY, description TEXT, value REAL, date TEXT, type TEXT, fixed_expense_id TEXT, receipt_base64 TEXT, created_at TEXT)`).run();

				if (request.method === 'GET') {
					const month = url.searchParams.get('month');
					let query = 'SELECT * FROM expense_history';
					const params: any[] = [];
					if (month) { query += ' WHERE date LIKE ?'; params.push(`${month}%`); }
					query += ' ORDER BY date DESC, created_at DESC';
					const { results } = await env.asaas_dashboard_db.prepare(query).bind(...params).all();
					return Response.json(results, { headers: corsHeaders });
				}
				if (request.method === 'POST') {
					const body = await request.json() as any;
					if (!body.description || !body.value || !body.date) return createErrorResponse('Missing required fields', 400);
					const id = crypto.randomUUID();
					await env.asaas_dashboard_db.prepare(`INSERT INTO expense_history (id, description, value, date, type, fixed_expense_id, receipt_base64, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).bind(id, body.description, body.value, body.date, body.type || 'EXTRA', body.fixed_expense_id || null, body.receipt_base64 || null, new Date().toISOString()).run();
					return Response.json({ success: true, id }, { headers: corsHeaders });
				}
				if (request.method === 'DELETE') {
					const id = url.searchParams.get('id');
					if (!id) return createErrorResponse('ID required', 400);
					await env.asaas_dashboard_db.prepare('DELETE FROM expense_history WHERE id = ?').bind(id).run();
					return Response.json({ success: true }, { headers: corsHeaders });
				}
			}

			return createErrorResponse('Endpoint Not Found', 404);

		} catch (e: any) {
			return createErrorResponse('Internal Server Error', 500, e.message);
		}
	},
};
