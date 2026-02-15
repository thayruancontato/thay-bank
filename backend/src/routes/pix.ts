import { Env } from '../index';
import { corsHeaders, createErrorResponse } from '../utils/response';

const ASAAS_BASE_URL = 'https://www.asaas.com/api/v3';

export async function handlePixRoutes(request: Request, env: Env, url: URL): Promise<Response | null> {

    if (url.pathname === '/api/pix/transfer' && request.method === 'POST') {
        console.log('Initiating PIX Transfer...');
        const body = await request.json() as any;

        if (!body.value || !body.pixAddressKey || !body.pixAddressKeyType) {
            return createErrorResponse('Missing required fields', 400);
        }

        const res = await fetch(`${ASAAS_BASE_URL}/transfers`, {
            method: 'POST',
            headers: {
                'access_token': env.ASAAS_API_KEY,
                'User-Agent': 'Asaas-Dashboard-App',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                value: body.value,
                pixAddressKey: body.pixAddressKey,
                pixAddressKeyType: body.pixAddressKeyType,
                description: body.description || 'Transferência via Asaas Dashboard',
                operationType: 'PIX'
            })
        });

        const text = await res.text();
        let data: any;
        try { data = JSON.parse(text); } catch (e) { return createErrorResponse('Asaas returned non-JSON', 502, text); }

        if (!res.ok) return createErrorResponse('Asaas Transfer Error', res.status, data);

        return Response.json(data, { headers: corsHeaders });
    }

    if (url.pathname === '/api/pix/address-key' && request.method === 'GET') {
        const key = url.searchParams.get('key');
        let type = url.searchParams.get('type');

        if (!key) return createErrorResponse('Chave não informada', 400);

        let cleanKey = key.trim();
        let detectedType = type;

        if (!detectedType || detectedType === 'null' || detectedType === 'undefined' || detectedType === 'AUTO') {
            const numeric = cleanKey.replace(/\D/g, '');
            if (cleanKey.includes('@')) detectedType = 'EMAIL';
            else if (numeric.length === 11) detectedType = 'CPF'; // Simplified logic from index.ts for brevity but kept core intent
            else if (numeric.length === 14) detectedType = 'CNPJ';
            else if (numeric.length >= 10 && numeric.length <= 13) detectedType = 'PHONE';
            else detectedType = 'EVP';
        }

        if (detectedType === 'CPF' || detectedType === 'CNPJ') cleanKey = cleanKey.replace(/\D/g, '');

        const strategies = [
            { method: 'POST', url: 'pix/addressKeys/validate', body: { pixAddressKey: cleanKey, pixAddressKeyType: detectedType } },
            { method: 'POST', url: 'pix/addressKeys/validateAddressKey', body: { pixAddressKey: cleanKey, pixAddressKeyType: detectedType } },
            { method: 'POST', url: 'pix/addressKeys/validate', body: { addressKey: cleanKey, pixAddressKeyType: detectedType } },
            { method: 'GET', url: `pix/addressKeys/validateAddressKey?pixAddressKey=${encodeURIComponent(cleanKey)}&pixAddressKeyType=${detectedType}` }
        ];

        let results: any[] = [];

        for (const s of strategies) {
            try {
                const fullUrl = `${ASAAS_BASE_URL}/${s.url}`;
                const options: any = {
                    method: s.method,
                    headers: { 'access_token': env.ASAAS_API_KEY, 'User-Agent': 'Asaas-Dashboard-App', 'Content-Type': 'application/json' }
                };
                if (s.method === 'POST') options.body = JSON.stringify(s.body);

                const asaasRes = await fetch(fullUrl, options);
                const body = await asaasRes.text();
                results.push({ strategy: s, status: asaasRes.status, response: body });

                if (asaasRes.ok) {
                    const data = JSON.parse(body);
                    return Response.json({
                        pixAddressKey: cleanKey,
                        pixAddressKeyType: detectedType,
                        name: data.ownerName || data.name,
                        bank: data.bank || { name: 'Banco Destino' },
                        cpfCnpj: data.cpfCnpj
                    }, { headers: corsHeaders });
                }
            } catch (e: any) { results.push({ strategy: s, error: e.message }); }
        }

        return createErrorResponse('Todas as estratégias seguras falharam.', 400, { results, key: cleanKey, detectedType });
    }

    return null;
}
