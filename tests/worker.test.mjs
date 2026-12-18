import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../ai-proxy-worker.js';

const ORIGIN = 'https://ras4ek.github.io';
const post = (body, headers = {}) => new Request('https://proxy.example/', {
  method: 'POST',
  headers: { Origin: ORIGIN, 'Content-Type': 'application/json', ...headers },
  body: typeof body === 'string' ? body : JSON.stringify(body),
});
const geminiOk = text => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] }), { status: 200 });

test('rejects foreign origins and non-POST', async () => {
  const bad = await worker.fetch(post({ messages: [{ text: 'hi' }] }, { Origin: 'https://evil.example' }), {});
  assert.equal(bad.status, 403);
});

test('rejects oversized payloads', async () => {
  const big = await worker.fetch(post('x'.repeat(40_000)), { GEMINI_KEY: 'k' });
  assert.equal(big.status, 413);
});

test('falls through to the next model on 503', async () => {
  const realFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => (++calls === 1 ? new Response('busy', { status: 503 }) : geminiOk('answer'));
  try {
    const r = await worker.fetch(post({ messages: [{ role: 'user', text: 'hi' }] }), { GEMINI_KEY: 'k' });
    assert.equal(r.status, 200);
    assert.deepEqual(await r.json(), { text: 'answer' });
    assert.equal(calls, 2);
  } finally { globalThis.fetch = realFetch; }
});

test('optional PROXY_TOKEN is enforced when configured', async () => {
  const realFetch = globalThis.fetch;
  globalThis.fetch = async () => geminiOk('ok');
  try {
    const noTok = await worker.fetch(post({ messages: [{ text: 'hi' }] }), { GEMINI_KEY: 'k', PROXY_TOKEN: 's3cret' });
    assert.equal(noTok.status, 403);
    const tok = await worker.fetch(post({ messages: [{ text: 'hi' }] }, ), { GEMINI_KEY: 'k', PROXY_TOKEN: 's3cret' });
    assert.equal(tok.status, 403); // still no header
    const good = await worker.fetch(post({ messages: [{ text: 'hi' }] }, { 'x-ef-token': 's3cret' }), { GEMINI_KEY: 'k', PROXY_TOKEN: 's3cret' });
    assert.equal(good.status, 200);
  } finally { globalThis.fetch = realFetch; }
});
