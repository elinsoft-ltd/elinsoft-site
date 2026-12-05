# Slice 6: The Dino page passes an ad's campaign on to its store buttons

**Status:** planned
**Touches:** `src/pages/dino.astro`, `src/data/links.ts`, `src/scripts/dino-enhance.ts` (the sticky "Get Dino" bar's store link must carry the campaign too), `src/components/StoreButtons.astro` (a data attribute per store button, if the script needs one), `src/scripts/campaign-links.ts` (new), `tests/campaign-links.test.ts` (new), `src/pages/dino/privacy.astro`, this file.

## Why

The owner is starting to market Dino Reader and the books with flyers (QR codes) and social posts. Every ad gets its own short link, `https://go.elinsoft.co.uk/<target>/<campaign>`, counted by the ReadTheStupidText Worker (ReadTheStupidText Slice 508) and made by the ClaudeSkills `ad-builder` skill (ClaudeSkills Slice 86). A link with target `dino` lands here as `https://elinsoft.co.uk/dino?utm_source=<channel>&utm_medium=<qr|link>&utm_campaign=<slug>`. Today the store buttons on this page are bare links (`src/data/links.ts:22-23`), so a parent who taps "Get it on Google Play" loses the campaign, and the stores can't say which ad brought the install.

## Decisions (decided by the ad-builder planning session, 2026-12-05, from the owner's RefineScope answers)

1. On load, a small external script (`campaign-links.ts`, no inline script: the CSP in `public/_headers` blocks inline) reads `utm_campaign` (pattern `^[a-z0-9-]{1,60}$`, anything else ignored) plus `utm_source` and `utm_medium`, and rewrites the store buttons:
   - Google Play: add `&referrer=` + URL-encoded `utm_source=..&utm_medium=..&utm_campaign=..` (Play Console's acquisition report reads it).
   - App Store: the campaign link form `https://apps.apple.com/app/apple-store/id6825053435?pt=<provider token>&ct=<slug>&mt=8`, with the same provider token as ReadTheStupidText Slice 508 (one constant in `links.ts`; if Slice 508 shipped without `pt`, use `ct` only).
   - Microsoft Store: add `?cid=<slug>` (Partner Center's campaign id parameter; confirm the name in Microsoft's docs before building and write the source here).
2. Nothing is stored on the device (no cookie, no localStorage) for this, so it needs no consent and does not change the consent banner (Slice 4). Google Analytics still reads the utm values only after Accept, as Slice 4 set up.
3. With no `utm_campaign` the buttons stay exactly as today.
4. The Dino privacy page gets one sentence: ad links pass a campaign name to the app stores; nothing about the visitor is stored.

## Work

- [ ] 1. `campaign-links.ts` as a pure function (URL in, button URLs out) plus the DOM wiring; tests in `tests/campaign-links.test.ts` (each store, bad slug ignored, no campaign leaves the link unchanged, URL encoding).
- [ ] 2. Load it from `dino.astro` only.
- [ ] 3. The privacy sentence in `src/pages/dino/privacy.astro`.

## Verification

- `npm test` and `npm run build` green.
- After the deploy of the merge: open `https://elinsoft.co.uk/dino?utm_source=flyer&utm_medium=qr&utm_campaign=test-check-en-2612` in a headless browser (Playwright) and read the three store buttons' `href`s: each carries the campaign; without the query they match `links.ts` exactly. Quote both sets here.
