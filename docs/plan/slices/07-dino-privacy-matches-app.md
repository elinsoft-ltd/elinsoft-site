# Slice 07 — Dino privacy page matches the app's

**Status:** built, not merged
**Touches:** `src/pages/dino/privacy.astro`, `src/data/links.ts`, `tests/privacy-age.test.ts` (new), `scripts/check-live-privacy.mjs` (new), this file.

## Why

ReadTheStupidText Slice 632 item 1 found that the live `https://elinsoft.co.uk/dino/privacy` says "aged 3 to 9", while the app repo's `site/dino/privacy.html` has said "aged 1 to 9" since 2026-12-05 (and carries the data-deletion section of 2026-12-10). `https://dino.elinsoft.co.uk/privacy` and `https://dinoreader.sirous.uk/privacy` already say 1 to 9: they are served by the app's own Worker. This page is a copy of that file in this site's layout, and the Play, App Store and Alexa privacy links point here, so the copy went stale.

## Work

- [x] 1. `src/pages/dino/privacy.astro` takes the body text of `site/dino/privacy.html` (ReadTheStupidText origin/main, effective date 10 December 2026, "aged 1 to 9", deletion section), keeping this site's layout and components.
- [x] 2. `src/data/links.ts` `ageRange` becomes 'Ages 1 to 9'.
- [x] 3. `tests/privacy-age.test.ts` fails when the privacy page's "aged N to M" differs from `links.ts` `ageRange`.
- [x] 4. `scripts/check-live-privacy.mjs` fetches the three live hosts and exits 1 when any "aged N to M" differs from `links.ts`. Run by hand after a deploy; not in CI (this repo has no scheduled live check).
- [ ] 5. After the merge deploys: `curl -s https://elinsoft.co.uk/dino/privacy | grep -o "aged [0-9] to 9"` prints "aged 1 to 9" and the script exits 0.
