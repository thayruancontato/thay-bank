export const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-api-key, access_token',
};

export const createErrorResponse = (message: string, status: number = 500, details?: any) => {
    return Response.json({
        error: true,
        message,
        details,
        timestamp: new Date().toISOString()
    }, { status, headers: corsHeaders });
};
