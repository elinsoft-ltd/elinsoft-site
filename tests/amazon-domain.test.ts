import { test } from 'node:test';
import assert from 'node:assert/strict';
import { amazonDomain, amazonUrl } from '../src/scripts/amazon-domain.ts';

const regions: [string, string][] = [
  ['en-US', 'com'],
  ['en-GB', 'co.uk'],
  ['en-IE', 'ie'],
  ['de-DE', 'de'],
  ['de-AT', 'de'],
  ['fr-FR', 'fr'],
  ['es-ES', 'es'],
  ['it-IT', 'it'],
  ['nl-NL', 'nl'],
  ['pl-PL', 'pl'],
  ['sv-SE', 'se'],
  ['nl-BE', 'com.be'],
  ['ja-JP', 'co.jp'],
  ['en-CA', 'ca'],
  ['en-AU', 'com.au'],
];

for (const [tag, domain] of regions) {
  test(`region ${tag} maps to amazon.${domain}`, () => {
    assert.equal(amazonDomain([tag]), domain);
  });
}

for (const [tag, domain] of [['de', 'de'], ['fr', 'fr'], ['es', 'es'], ['it', 'it'], ['nl', 'nl'], ['pl', 'pl'], ['sv', 'se'], ['ja', 'co.jp']]) {
  test(`bare language ${tag} maps to amazon.${domain}`, () => {
    assert.equal(amazonDomain([tag]), domain);
  });
}

test('an unmapped language or region stays on amazon.co.uk', () => {
  assert.equal(amazonDomain(['en']), 'co.uk');
  assert.equal(amazonDomain(['ko-KR']), 'co.uk');
  assert.equal(amazonDomain([]), 'co.uk');
  assert.equal(amazonDomain(['', null, undefined]), 'co.uk');
});

test('the region wins over the language, and the first tag that maps decides', () => {
  assert.equal(amazonDomain(['de-CH', 'en-US']), 'de');
  assert.equal(amazonDomain(['fr-CA']), 'ca');
  assert.equal(amazonDomain(['en', 'en-US', 'de']), 'com');
});

test('a first tag with a mapped bare language is not overridden by a later region', () => {
  assert.equal(amazonDomain(['de', 'en-US']), 'de');
  assert.equal(amazonDomain(['fr', 'en-GB']), 'fr');
  assert.equal(amazonDomain(['de']), 'de');
  assert.equal(amazonDomain(['en-IE']), 'ie');
});

test('later tags count only while the earlier ones map to nothing', () => {
  assert.equal(amazonDomain(['en', 'de']), 'de');
  assert.equal(amazonDomain(['en', 'de-DE']), 'de');
  assert.equal(amazonDomain(['ko', 'en']), 'co.uk');
});

test('extension subtags are not read as a region', () => {
  assert.equal(amazonDomain(['de-u-ca-gregory']), 'de');
  assert.equal(amazonDomain(['de-x-ca']), 'de');
  assert.equal(amazonDomain(['en-u-rg-uszzzz']), 'co.uk');
  assert.equal(amazonDomain(['en-US-u-ca-gregory']), 'com');
});

test('a script subtag does not hide the region', () => {
  assert.equal(amazonDomain(['en-Latn-US']), 'com');
});

test('tags are matched case-insensitively', () => {
  assert.equal(amazonDomain(['EN-ie']), 'ie');
  assert.equal(amazonDomain(['DE']), 'de');
});

test('Object.prototype names are not languages and give the default', () => {
  assert.equal(amazonDomain(['constructor']), 'co.uk');
  assert.equal(amazonDomain(['toString']), 'co.uk');
});

test('amazonUrl builds the product page and defaults to co.uk', () => {
  assert.equal(amazonUrl('B0HT8CR9GK'), 'https://www.amazon.co.uk/dp/B0HT8CR9GK');
  assert.equal(amazonUrl('B0HT8CR9GK', 'ie'), 'https://www.amazon.ie/dp/B0HT8CR9GK');
});
