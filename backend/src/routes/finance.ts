import { Env } from '../index';
import { corsHeaders, createErrorResponse } from '../utils/response';

const ASAAS_BASE_URL = 'https://www.asaas.com/api/v3';

export async function handleFinanceRoutes(request: Request, env: Env, url: URL): Promise<Response | null> {

    // --- Finance Summary ---
    if (url.pathname === '/api/finance/summary') {
        const headers = {
            'access_token': env.ASAAS_API_KEY,
            'User-Agent': 'Asaas-Dashboard-App'
        };

        const [balanceRes, paymentsRes] = await Promise.all([
            fetch(`${ASAAS_BASE_URL}/finance/balance`, { headers }),
            fetch(`${ASAAS_BASE_URL}/payments?status=PENDING&limit=20`, { headers })
        ]);

        let currentBalance = 0;
        let receivables = 0;
        let payables = 0;

        if (balanceRes.ok) {
            const balData = await balanceRes.json() as any;
            currentBalance = balData.balance || 0;
        }

        if (paymentsRes.ok) {
            const payData = await paymentsRes.json() as any;
            const payments: any[] = payData.data || [];
            receivables = payments
                .filter((p: any) => (p.value || 0) > 0)
                .reduce((acc: number, curr: any) => acc + (curr.netValue || curr.value || 0), 0);
        }

        if (env.asaas_dashboard_db) {
            try {
                const planned = await env.asaas_dashboard_db.prepare("SELECT SUM(value) as total FROM planned_income WHERE status = 'PENDING'").first() as any;
                const fixed = await env.asaas_dashboard_db.prepare("SELECT SUM(value) as total FROM fixed_expenses WHERE status = 'PENDING'").first() as any;

                receivables += (planned?.total || 0);
                payables = (fixed?.total || 0);
            } catch (d1Err) {
                console.error("Summary D1 Error:", d1Err);
            }
        }

        return Response.json({
            receivables,
            payables,
            balance: currentBalance,
            forecast: currentBalance + receivables - payables
        }, { headers: corsHeaders });
    }

    // --- Income API ---
    if (url.pathname === '/api/finance/income') {
        const startDate = url.searchParams.get('startDate');
        const endDate = url.searchParams.get('endDate');

        if (!startDate || !endDate) return createErrorResponse('startDate and endDate required', 400);

        const headers = { 'access_token': env.ASAAS_API_KEY, 'User-Agent': 'Asaas-Dashboard-App' };
        const asaasUrl = `${ASAAS_BASE_URL}/financialTransactions?startDate=${startDate}&endDate=${endDate}&limit=100`;

        const res = await fetch(asaasUrl, { headers });
        if (!res.ok) return createErrorResponse('Asaas API Error (Income)', res.status, await res.text());

        const data = await res.json() as any;
        const transactions: any[] = data.data || [];

        // Deduplication Logic
        const groups: Record<string, any[]> = {};
        const leftovers: any[] = [];

        transactions.forEach((t: any) => {
            const groupId = t.paymentId || t.transferId || t.creditCardTransactionId || t.externalReference;
            if (groupId) {
                if (!groups[groupId]) groups[groupId] = [];
                groups[groupId].push(t);
            } else {
                leftovers.push(t);
            }
        });

        let totalIncome = 0;
        Object.values(groups).forEach(group => {
            const sum = group.reduce((acc, curr) => acc + (curr.value || 0), 0);
            if (Math.abs(sum) > 0.001) {
                group.forEach(t => { if (t.value > 0) totalIncome += t.value; });
            }
        });
        leftovers.forEach(t => { if (t.value > 0) totalIncome += t.value; });

        return Response.json({ startDate, endDate, totalIncome, count: transactions.length, hasMore: data.hasMore }, { headers: corsHeaders });
    }

    // --- Expense API ---
    if (url.pathname === '/api/finance/expense') {
        const startDate = url.searchParams.get('startDate');
        const endDate = url.searchParams.get('endDate');

        if (!startDate || !endDate) return createErrorResponse('startDate and endDate required', 400);

        const headers = { 'access_token': env.ASAAS_API_KEY, 'User-Agent': 'Asaas-Dashboard-App' };
        const asaasUrl = `${ASAAS_BASE_URL}/financialTransactions?startDate=${startDate}&endDate=${endDate}&limit=100`;

        const res = await fetch(asaasUrl, { headers });
        if (!res.ok) return createErrorResponse('Asaas API Error (Expense)', res.status, await res.text());

        const data = await res.json() as any;
        const transactions: any[] = data.data || [];

        const groups: Record<string, any[]> = {};
        const leftovers: any[] = [];

        transactions.forEach((t: any) => {
            const groupId = t.paymentId || t.transferId || t.creditCardTransactionId || t.externalReference;
            if (groupId) {
                if (!groups[groupId]) groups[groupId] = [];
                groups[groupId].push(t);
            } else {
                leftovers.push(t);
            }
        });

        let totalExpense = 0;
        Object.values(groups).forEach(group => {
            const sum = group.reduce((acc, curr) => acc + (curr.value || 0), 0);
            if (Math.abs(sum) > 0.001) {
                group.forEach(t => { if (t.value < 0) totalExpense += Math.abs(t.value); });
            }
        });
        leftovers.forEach(t => { if (t.value < 0) totalExpense += Math.abs(t.value); });

        return Response.json({ startDate, endDate, totalExpense, count: transactions.length, hasMore: data.hasMore }, { headers: corsHeaders });
    }

    // --- Transactions API ---
    if (url.pathname === '/api/transactions') {
        const headers = { 'access_token': env.ASAAS_API_KEY, 'User-Agent': 'Asaas-Dashboard-App' };
        const res = await fetch(`${ASAAS_BASE_URL}/financialTransactions?limit=20`, { headers });
        if (!res.ok) return createErrorResponse('Asaas API Error (Transactions)', res.status, await res.text());
        const data = await res.json() as any;
        return Response.json(data, { headers: corsHeaders });
    }

    return null;
}
