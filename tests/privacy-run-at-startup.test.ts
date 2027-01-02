import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const PERMISSION = /<strong>Run at startup<\/strong> permission,[^<]*/;

test('the Dino privacy page says a start after a restart may make the usual requests', () => {
  const page = readFileSync(new URL('../src/pages/dino/privacy.astro', import.meta.url), 'utf8');
  const sentence = PERMISSION.exec(page)?.[0] ?? '';
  assert.match(sentence, /may make the same requests as at any other start/);
  assert.doesNotMatch(sentence, /sends nothing/);
});
