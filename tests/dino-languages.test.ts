import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dinoLanguages, dinoParentFacts } from '../src/data/links.ts';

test('Dino lists 22 different languages', () => {
  assert.equal(dinoLanguages.length, 22);
  assert.equal(new Set(dinoLanguages).size, 22);
});

test('the "For parents" languages row gives the count and names every language', () => {
  const row = dinoParentFacts.languages ?? '';
  assert.match(row, /\b22 languages\b/);
  for (const language of dinoLanguages) assert.ok(row.includes(language), `${language} is named`);
});

test('the Dino privacy page states no language count of its own to drift', () => {
  const page = readFileSync(new URL('../src/pages/dino/privacy.astro', import.meta.url), 'utf8');
  assert.equal(/one of the ([\w-]+) the app offers/.exec(page)?.[1], 'languages');
});
