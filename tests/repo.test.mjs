import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const html = fs.readFileSync('index.html', 'utf8');

test('index.html has exactly one closing </html> and nothing after it (duplicated-tail regression)', () => {
  assert.equal((html.match(/<\/html>/g) || []).length, 1);
  assert.ok(html.trimEnd().endsWith('</html>'));
});

test('resources catalog: 65+ entries, all https, known categories', () => {
  const entries = [...html.matchAll(/\n    R\('([^']+)','(https:[^']+)','([^']+)'/g)];
  assert.ok(entries.length >= 65, `expected >=65 resources, got ${entries.length}`);
  const cats = new Set(['Словари','Грамматика','Подкасты и аудио','YouTube','Приложения','Чтение','Письмо','Произношение','С носителями','IELTS и TOEFL']);
  for (const [, name, url, cat] of entries) assert.ok(cats.has(cat), `${name}: unknown category ${cat}`);
  const urls = entries.map(e => e[2]);
  assert.equal(new Set(urls).size, urls.length, 'duplicate resource URLs');
});

test('C1-C2 academic vocabulary category present with 20+ words', () => {
  const i = html.indexOf('C1–C2 Академический словарь');
  assert.ok(i > 0);
  const block = html.slice(i, html.indexOf(']});', i));
  assert.ok((block.match(/\{word:/g) || []).length >= 20);
});

test('tutor role-play scenarios include job interview and doctor', () => {
  assert.ok(html.includes("id:'job'"));
  assert.ok(html.includes("id:'doctor'"));
});

test('service worker cache version is bumped past ef-v12', () => {
  const sw = fs.readFileSync('sw.js', 'utf8');
  const m = sw.match(/const CACHE = 'ef-v(\d+)'/);
  assert.ok(m && Number(m[1]) >= 13);
});
