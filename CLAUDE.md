# elinsoft-site

The company site for ELINSOFT LTD: `elinsoft.co.uk/` (home), `/dino` (landing page), `/privacy`, 404. Astro 7, static output, plain CSS, vanilla TypeScript. Deployed as the static-assets Worker `elinsoft-site` (`wrangler.jsonc`) by Cloudflare Workers Builds on merge to `main` only (never deploy from a shell).

## Commands

- `npm ci` then `npm run dev` (port 4321), `npm run build` (to `dist/`), `npm run preview`
- `npx astro check` must report 0 errors, 0 warnings
- `npm test` runs `node --test` (the analytics gate)
- `npm run icons` regenerates `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `og.png` and `og-dino.png` from `scripts/fonts/` (outputs are committed)

## Map

- `src/data/links.ts`: store URLs, paperback ASINs, the null "For parents" facts and the company facts
- `src/assets/` + `src/data/assets.ts`: the real pictures (app icons, covers, book pages, app screenshots), all rendered through `<Picture>` (AVIF/WebP + fallback); `public/audio/` holds the one narration clip (`listen.ts`, press only)
- `src/layouts/Layout.astro`: head, meta, skip link, header slot (default `Header`), footer
- `src/components/`: `Mark`, `Wordmark` (`--smiley-y`, `--smiley-size`), `Smiley`, `DinoMark`, `Header`, `Footer`, `StoreButtons`, `DeviceShot` (screenshot in a device frame), `Cover` (book cover)
- `src/styles/global.css` (brand tokens), `src/styles/dino.css` (/dino only)
- `src/scripts/listen.ts` (audio button), `dino-enhance.ts` (sticky bar store by user agent, Amazon storefront), pure `amazon-domain.ts` and `store-pick.ts` (tested in `tests/`)
- `src/data/seo.ts` (JSON-LD, sitemap paths), `src/pages/sitemap.xml.ts`, `public/robots.txt`
- `src/components/ConsentBanner.astro`, `src/scripts/analytics.ts` (GA4 after consent), `analytics-gate.ts` (who counts); `tests/` holds the gate tests
- `public/_headers`: security headers and CSP

## Rules

- Placeholders live only in `src/data/links.ts`, as `null` with a `// TODO(owner):` comment. Never invent URLs, ratings, reviews or download counts. A `null` store link renders as a disabled non-link, never `href="#"`.
- The only address on the site is the registered office, 128 City Road, London, EC1V 2NX. No other address.
- Google Analytics 4 only after the visitor presses "Accept analytics" (`src/scripts/analytics.ts`); before that, and after Reject, nothing goes to Google Analytics. Analytics count only real visitors on elinsoft.co.uk / www (`analytics-gate.ts`: never automated browsers, dev builds or other hosts). No ads, no other tracking. The only third-party request on load is Google Fonts. E2E tests block Google's analytics hosts at the network layer.
- JSON-LD holds only facts from `links.ts`: never offers, prices, ratings or reviews.
- The CSP allows no inline scripts or `style=""` attributes: keep scripts external (Astro `<script>` bundles) and set dynamic values from script through CSSOM, never as inline markup.
- `/dino` is a normal scrolling page: no scroll-jacking, no scroll-snap, no pinned scenes; the phone-only "Get Dino" bar is the only sticky element. It works with JS off (scripts only enhance). Motion is decorative only (moon, cover, step screenshots, hover lift: transform and opacity), inside `prefers-reduced-motion: no-preference`; text never animates.
- The "For parents" rows come from `dinoParentFacts`, filled from the Dino store listings and the Dino privacy policy (null = dashed "[FILL IN]" in dev, row omitted in production). Never write "no tracking" or guess a value; never claim more than the policy says.
- Store badges are the stores' official files in `src/assets/badges/` (`SOURCES.md` has the rules), used unmodified through `StoreButtons`; a null store URL renders the muted "Coming soon" text, never a greyed logo.
- Brand colours are fixed; darken text, never the brand fills, when contrast is short.
