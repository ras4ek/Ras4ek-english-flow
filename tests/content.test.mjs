import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

function loadContent(file, globalName) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
  return ctx.window[globalName];
}

const reading = loadContent('exam-content-reading.js', 'EXAM_READING');
const listening = loadContent('exam-content-listening.js', 'EXAM_LISTENING');

function walk(node, path, issues) {
  if (Array.isArray(node)) node.forEach((v, i) => walk(v, `${path}[${i}]`, issues));
  else if (node && typeof node === 'object') {
    if (Array.isArray(node.opts) && typeof node.a === 'string' && node.opts.length &&
        !node.opts.includes(node.a) && !node.opts.some(o => String(o).split('.')[0] === node.a)) {
      issues.push(`${path}: answer ${JSON.stringify(node.a)} not in opts`);
    }
    if ('a' in node && Array.isArray(node.a) && node.a.length === 0) issues.push(`${path}: empty answer list`);
    Object.entries(node).forEach(([k, v]) => walk(v, `${path}.${k}`, issues));
  }
  return issues;
}

test('reading: 2 variants x 3 passages x 40 questions, answers valid', () => {
  assert.equal(reading.length, 2);
  for (const v of reading) {
    assert.equal(v.texts.length, 3);
    const total = v.texts.reduce((n, t) => n + t.groups.reduce((m, g) => m + g.questions.length, 0), 0);
    assert.equal(total, 40, `${v.id} should have 40 questions`);
  }
  assert.deepEqual(walk(reading, 'reading', []), []);
});

test('listening: 2 variants, 40 questions, answers valid', () => {
  assert.equal(listening.length, 2);
  for (const v of listening) {
    const total = v.parts.reduce((n, p) => n + p.groups.reduce((m, g) => m + g.questions.length, 0), 0);
    assert.equal(total, 40, `${v.id} should have 40 questions`);
    for (const p of v.parts) assert.ok(p.script.length > 0, 'each part needs an audio script');
  }
  assert.deepEqual(walk(listening, 'listening', []), []);
});

test('index.html: every inline script parses', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  assert.ok(scripts.length >= 5);
  for (const src of scripts) new vm.Script(src); // throws SyntaxError on broken code
});

test('sw.js: every precached asset exists on disk', () => {
  const sw = fs.readFileSync('sw.js', 'utf8');
  const m = sw.match(/const ASSETS = \[([^\]]+)\]/);
  assert.ok(m);
  const assets = [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]).filter(a => a !== './');
  for (const a of assets) assert.ok(fs.existsSync(a), `missing asset ${a}`);
});
