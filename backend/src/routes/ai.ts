import { Env } from '../index';
import { corsHeaders, createErrorResponse } from '../utils/response';

export async function handleAIRoutes(request: Request, env: Env, url: URL): Promise<Response | null> {

    // --- Gemini Analysis Endpoint ---
    if (url.pathname === '/api/ai/analyze' && request.method === 'POST') {
        if (!env.GEMINI_API_KEY) {
            return createErrorResponse('GEMINI_API_KEY not configured', 500);
        }

        const body = await request.json() as any;
        const { imageBase64, prompt } = body;

        if (!imageBase64) return createErrorResponse('Image required', 400);

        try {
            const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;

            const payload = {
                contents: [{
                    parts: [
                        { text: prompt || "Analise este comprovante financeiro. Extraia: Valor total, Data, Estabelecimento e Categoria sugerida." },
                        { inline_data: { mime_type: "image/jpeg", data: imageBase64 } }
                    ]
                }]
            };

            const response = await fetch(geminiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorText = await response.text();
                return createErrorResponse('Gemini API Error', response.status, errorText);
            }

            const data = await response.json();
            return Response.json(data, { headers: corsHeaders });

        } catch (error: any) {
            return createErrorResponse('Internal AI Error', 500, error.message);
        }
    }

    return null;
}
