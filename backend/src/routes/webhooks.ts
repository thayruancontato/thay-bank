import { Env } from '../index';
import { corsHeaders, createErrorResponse } from '../utils/response';

export async function handleWebhookRoutes(request: Request, env: Env, url: URL): Promise<Response | null> {

    if (url.pathname === '/api/webhook' && request.method === 'POST') {
        const asaasToken = request.headers.get('asaas-access-token');
        if (asaasToken !== env.WEBHOOK_TOKEN) {
            return createErrorResponse('Unauthorized', 401);
        }

        const body = await request.json() as any;
        console.log('Webhook Received:', body.event);

        const event = body.event;
        const payment = body.payment || body.transfer;

        if (payment && env.asaas_dashboard_db) {
            // Upsert transaction into D1
            await env.asaas_dashboard_db.prepare(`
                INSERT INTO transactions (id, date, description, value, type, status)
                VALUES (?, ?, ?, ?, ?, ?)
                ON CONFLICT(id) DO UPDATE SET
                    status = excluded.status,
                    value = excluded.value
            `).bind(
                payment.id,
                payment.dateCreated || new Date().toISOString(),
                payment.description || `Evento: ${event}`,
                payment.value || 0,
                payment.object || 'PAYMENT',
                event
            ).run();
        }

        return Response.json({ success: true }, { headers: corsHeaders });
    }

    return null;
}
