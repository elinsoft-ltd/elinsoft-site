// Fetches the three live Dino privacy pages and exits 1 when their "aged N to M" line differs
// from the one in src/data/links.ts (the age range the repo says) or from each other.
// Run by hand after a deploy: node scripts/check-live-privacy.mjs
import { readFileSync } from 'node:fs';

const HOSTS = [
  'https://elinsoft.co.uk/dino/privacy',
  'https://dino.elinsoft.co.uk/privacy',
  'https://dinoreader.sirous.uk/privacy',
];

const linksText = readFileSync(new URL('../src/data/links.ts', import.meta.url), 'utf8');
const expected = /ageRange:\s*'Ages (\d+ to \d+)'/.exec(linksText)?.[1];
if (!expected) {
  console.error('links.ts has no ageRange of the form "Ages N to M"');
  process.exit(1);
}

async function agesAt(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) return { url, error: `HTTP ${res.status}` };
  const text = await res.text();
  return { url, ages: [...text.matchAll(/aged (\d+ to \d+)/g)].map((m) => m[1]) };
}

let bad = false;
for (const url of HOSTS) {
  let r;
  try {
    r = await agesAt(url);
  } catch (e) {
    r = { url, error: String(e) };
  }
  const ok = !r.error && r.ages.length > 0 && r.ages.every((a) => a === expected);
  const found = r.error ?? (r.ages.map((a) => 'aged ' + a).join(', ') || 'no age line found');
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${url}: ${found} (expected aged ${expected})`);
  if (!ok) bad = true;
}
process.exit(bad ? 1 : 0);
