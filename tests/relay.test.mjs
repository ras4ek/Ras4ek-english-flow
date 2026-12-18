import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { collectStream, cors } = require('../custom-relay.js');

function sseResponse(lines) {
  const enc = new TextEncoder();
  return { body: new ReadableStream({ start(c) { for (const l of lines) c.enqueue(enc.encode(l)); c.close(); } }) };
}

test('collectStream assembles delta events', async () => {
  const r = sseResponse([
    'data: {"type":"response.output_text.delta","delta":"Hello "}\n',
    'data: {"type":"response.output_text.delta","delta":"world"}\n',
    'data: [DONE]\n',
  ]);
  assert.equal(await collectStream(r), 'Hello world');
});

test('collectStream falls back to output_text.done / response.completed', async () => {
  const done = sseResponse(['data: {"type":"response.output_text.done","text":"final text"}\n']);
  assert.equal(await collectStream(done), 'final text');
  const completed = sseResponse(['data: {"type":"response.completed","response":{"output":[{"content":[{"type":"output_text","text":"from completed"}]}]}}\n']);
  assert.equal(await collectStream(completed), 'from completed');
});

test('cors only allows listed origins', () => {
  assert.equal(cors('https://ras4ek.github.io').ok, true);
  assert.equal(cors('https://evil.example').ok, false);
  assert.equal(cors('').ok, false);
});
