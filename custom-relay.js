// Relay for the tutor's "Свой ключ (OpenAI)" source.
// Upstream proxies like jarvisai.to only accept the OpenAI Responses API with
// stream:true and send no CORS headers, so a phone browser cannot call them
// directly. This relay adds CORS, forces streaming, assembles the SSE answer
// and returns plain JSON {text}. The API key never lives here: it is sent by
// the browser as a Bearer header and forwarded as-is.
// Run: RELAY_PORT=8091 node custom-relay.js
const http = require('http');
const UPSTREAM = process.env.RELAY_UPSTREAM || 'https://jarvisai.to/v1/responses';
const PORT = Number(process.env.RELAY_PORT || 8091);
const ORIGINS = ['https://ras4ek.github.io', 'http://localhost:8080', 'http://localhost:8081'];
const MODEL_DEFAULT = 'gpt-6.1-sol';

function cors(origin) {
  const ok = ORIGINS.includes(origin);
  return { ok, headers: { 'Access-Control-Allow-Origin': ok ? origin : ORIGINS[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Vary': 'Origin' } };
}

function readBody(req) {
  return new Promise((res, rej) => {
    let b = '';
    req.on('data', c => { b += c; if (b.length > 1e6) { rej(new Error('too large')); req.destroy(); } });
    req.on('end', () => res(b));
    req.on('error', rej);
  });
}

// Upstream answers only in SSE; flatten it into one string.
async function collectStream(r) {
  const reader = r.body.getReader(), dec = new TextDecoder();
  let buf = '', out = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i;
    while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line.startsWith('data:')) continue;
      const d = line.slice(5).trim();
      if (!d || d === '[DONE]') continue;
      try {
        const e = JSON.parse(d);
        if (e.type === 'response.output_text.delta' && e.delta) out += e.delta;
        else if (e.type === 'response.output_text.done' && e.text && !out) out = e.text;
        else if (e.type === 'response.completed' && e.response && !out) {
          for (const item of e.response.output || []) for (const c of item.content || []) if (c.type === 'output_text' && c.text) out += c.text;
        }
      } catch (_) {}
    }
  }
  return out.trim();
}

async function handler(req, res) {
  const { ok, headers: corsHeaders } = cors(req.headers.origin || '');
  if (req.method === 'OPTIONS') { res.writeHead(204, corsHeaders); return res.end(); }
  if (req.method === 'GET') { res.writeHead(200, corsHeaders); return res.end('custom-ai relay: ok'); }
  if (req.method !== 'POST' || !ok) { res.writeHead(403, corsHeaders); return res.end('Forbidden'); }
  let body;
  try { body = JSON.parse(await readBody(req)); } catch (e) { res.writeHead(400, corsHeaders); return res.end('Bad request'); }
  const auth = String(req.headers.authorization || '');
  if (!auth.startsWith('Bearer ') || auth.length < 10) { res.writeHead(401, { ...corsHeaders, 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ error: 'no-key' })); }
  const input = (Array.isArray(body.input) ? body.input : []).slice(-12).map(m => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    content: [{ type: 'input_text', text: String(m.text || '').slice(0, 1500) }]
  }));
  if (!input.length) { res.writeHead(400, corsHeaders); return res.end('Bad request'); }
  const payload = { model: String(body.model || MODEL_DEFAULT), stream: true, input, max_output_tokens: 900 };
  const system = String(body.system || '').slice(0, 2000);
  if (system) payload.instructions = system;
  try {
    const r = await fetch(UPSTREAM, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': auth }, body: JSON.stringify(payload), signal: AbortSignal.timeout(Number(process.env.RELAY_TIMEOUT_MS || 60000)) });
    if (!r.ok) {
      const t = await r.text().catch(() => '');
      res.writeHead(r.status === 429 ? 429 : r.status >= 400 && r.status < 500 ? r.status : 502, { ...corsHeaders, 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ error: r.status, message: t.slice(0, 300) }));
    }
    const text = await collectStream(r);
    res.writeHead(200, { ...corsHeaders, 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ text }));
  } catch (e) {
    res.writeHead(502, { ...corsHeaders, 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'relay', message: String((e && e.message) || e) }));
  }
}

if (require.main === module) {
  http.createServer(handler).listen(PORT, () => console.log('custom-ai relay listening on ' + PORT));
}
module.exports = { collectStream, cors, readBody, handler };
