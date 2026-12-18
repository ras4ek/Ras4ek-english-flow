// Cloudflare Worker: keeps your Gemini key on the server so the site needs no key from users.
// Setup: Workers & Pages -> Create Worker -> paste this -> Settings -> Variables -> add secret GEMINI_KEY.
// Do NOT attach a billing card to the Google project: the free tier then simply stops at its limit.
//
// SECURITY NOTE: the Origin check below is NOT authentication — any non-browser
// client can forge an Origin header. It only stops casual browser abuse from
// other sites. Protect the key for real by (a) setting a quota/budget alert in
// Google Cloud, and (b) optionally setting the PROXY_TOKEN secret here and the
// same value in the site's EF_PROXY_TOKEN — then requests must send it as the
// x-ef-token header. The in-memory rate limit is best-effort per isolate.
const ORIGINS = ['https://ras4ek.github.io'];
const MODELS = ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-2.5-flash-lite'];
const MAX_BODY = 32_768;          // bytes; a chat turn never needs more
const UPSTREAM_TIMEOUT_MS = 20_000;
const RATE_LIMIT = 30;            // requests per IP per minute, per isolate
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now(), win = Math.floor(now / 60_000);
  const key = ip + ':' + win;
  const n = (hits.get(key) || 0) + 1;
  hits.set(key, n);
  if (hits.size > 500) for (const k of hits.keys()) if (!k.endsWith(':' + win)) hits.delete(k);
  return n > RATE_LIMIT;
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const ok = ORIGINS.includes(origin);
    const cors = { 'Access-Control-Allow-Origin': ok ? origin : ORIGINS[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, x-ef-token', 'Vary': 'Origin' };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (req.method !== 'POST' || !ok) return new Response('Forbidden', { status: 403, headers: cors });
    if (env.PROXY_TOKEN && req.headers.get('x-ef-token') !== env.PROXY_TOKEN) return new Response('Forbidden', { status: 403, headers: cors });
    if (rateLimited(req.headers.get('CF-Connecting-IP') || 'unknown')) return new Response(JSON.stringify({ error: 429 }), { status: 429, headers: { ...cors, 'Content-Type': 'application/json' } });
    const len = Number(req.headers.get('Content-Length') || 0);
    if (len > MAX_BODY) return new Response('Payload too large', { status: 413, headers: cors });
    let raw; try { raw = await req.text(); } catch (e) { return new Response('Bad request', { status: 400, headers: cors }); }
    if (raw.length > MAX_BODY) return new Response('Payload too large', { status: 413, headers: cors });
    let body; try { body = JSON.parse(raw); } catch (e) { return new Response('Bad request', { status: 400, headers: cors }); }
    const contents = (Array.isArray(body.messages) ? body.messages : []).slice(-12).map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: String(m.text || '').slice(0, 1500) }] }));
    if (!contents.length) return new Response('Bad request', { status: 400, headers: cors });
    const system = String(body.system || '').slice(0, 2000);
    let lastStatus = 502;
    for (const m of MODELS) {
      let r;
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': env.GEMINI_KEY },
          signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
          // thinkingConfig: 2.5 models spend tokens on hidden "thinking" by default,
          // which can eat the whole maxOutputTokens budget and return an empty answer.
          body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents, generationConfig: { temperature: 0.7, maxOutputTokens: 700, thinkingConfig: { thinkingBudget: 0 } } }) });
      } catch (e) { lastStatus = 502; continue; }
      // Model missing, overloaded or rate-limited: try the next model instead
      // of failing the whole request (previously only 404 fell through).
      if (r.status === 404 || r.status === 429 || r.status >= 500) { lastStatus = r.status === 429 ? 429 : 502; continue; }
      if (!r.ok) return new Response(JSON.stringify({ error: r.status }), { status: 502, headers: { ...cors, 'Content-Type': 'application/json' } });
      const j = await r.json();
      const text = (((j.candidates || [])[0] || {}).content || {}).parts;
      const out = (text || []).map(p => p.text || '').join('').trim();
      if (!out) { lastStatus = 502; continue; }
      return new Response(JSON.stringify({ text: out }), { headers: { ...cors, 'Content-Type': 'application/json' } });
    }
    return new Response(JSON.stringify({ error: lastStatus }), { status: lastStatus, headers: { ...cors, 'Content-Type': 'application/json' } });
  }
};
