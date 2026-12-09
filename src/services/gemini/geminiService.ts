// IndianMart – Gemini AI Service
// NOTE: Never call Gemini API directly from client-side code.
// In production, proxy through a secure backend function (Supabase Edge Function).

export interface GeminiRequest {
  prompt: string;
  context?: string;
  maxTokens?: number;
}

export interface GeminiResponse {
  text: string;
  success: boolean;
  error?: string;
}

/**
 * Call Gemini via a secure backend proxy.
 * In production: set VITE_GEMINI_PROXY_URL to your Supabase Edge Function URL.
 * The Edge Function holds the GEMINI_API_KEY securely server-side.
 */
export const callGemini = async (request: GeminiRequest): Promise<GeminiResponse> => {
  const proxyUrl = import.meta.env.VITE_GEMINI_PROXY_URL;

  if (!proxyUrl) {
    // Fall back to mock mode in development
    console.warn('[Gemini] No proxy URL configured. Using mock mode.');
    return { text: 'Mock response — configure VITE_GEMINI_PROXY_URL to enable live AI.', success: true };
  }

  try {
    const res = await fetch(proxyUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: request.prompt,
        context: request.context,
        maxTokens: request.maxTokens ?? 1024,
      }),
    });

    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    return { text: data.text || data.candidates?.[0]?.content?.parts?.[0]?.text || '', success: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    console.error('[Gemini] Error:', msg);
    return { text: '', success: false, error: msg };
  }
};

/**
 * Supabase Edge Function template (deploy at supabase/functions/gemini-proxy/index.ts):
 *
 * import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
 *
 * serve(async (req) => {
 *   const { prompt, context, maxTokens } = await req.json()
 *   const apiKey = Deno.env.get("GEMINI_API_KEY")
 *
 *   const response = await fetch(
 *     `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`,
 *     {
 *       method: "POST",
 *       headers: { "Content-Type": "application/json" },
 *       body: JSON.stringify({
 *         contents: [{ parts: [{ text: context ? `${context}\n\nUser: ${prompt}` : prompt }] }],
 *         generationConfig: { maxOutputTokens: maxTokens ?? 1024 }
 *       })
 *     }
 *   )
 *   const data = await response.json()
 *   return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } })
 * })
 */
