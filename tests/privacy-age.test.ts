import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dinoParentFacts } from '../src/data/links.ts';

const AGE_IN_PRIVACY = /aged (\d+) to (\d+)/g;

function agesIn(text: string): string[] {
  return [...text.matchAll(AGE_IN_PRIVACY)].map((m) => `${m[1]} to ${m[2]}`);
}

test('the Dino privacy page states the same age range as links.ts', () => {
  const page = readFileSync(new URL('../src/pages/dino/privacy.astro', import.meta.url), 'utf8');
  const fromLinks = /(\d+) to (\d+)/.exec(dinoParentFacts.ageRange ?? '');
  assert.ok(fromLinks, 'links.ts ageRange has an "N to M" range');
  const ages = agesIn(page);
  assert.ok(ages.length > 0, 'the privacy page says "aged N to M"');
  for (const a of ages) assert.equal(a, `${fromLinks[1]} to ${fromLinks[2]}`);
});
