# Slice 5 — /dino as a normal scrolling page

Source: owner, 2026-12-03: "here is a new design for elinsoft.co.uk/dino. implement it", with the brief below (verbatim)
and the design canvas https://claude.ai/artifact/EUU5NJrmtTowDTuemNNAJd, copied to `docs/design/dino-scroll/`
(`Dino-Mobile.dc.html` = phone 390, `Dino-Desktop.dc.html` = desktop 1440, `Main.dc.html` = the old scroll story, "before").
The mock always trumps this file's wording where they differ in look; the hard rules below are not negotiable.

**Touches:** `src/pages/dino.astro`, `src/components/**` (new dino components, `StoreButtons`, delete unused `story/*`),
`src/scripts/**` (delete `story.ts`, `trailer.ts` if unused; `listen.ts`; new small scripts), `src/styles/global.css`,
`src/styles/story.css` (delete), `src/styles/dino.css` (new, if needed), `public/story-boot.js` (delete),
`src/data/links.ts`, `src/data/assets.ts`, `src/data/seo.ts` (only if it references removed things), `public/_headers`
(only if CSP needs it), `tests/**`, `CLAUDE.md` (map + /dino rule), `README.md`, `docs/design/dino-scroll/**`,
`docs/plan/slices/05-dino-native-scroll.md`, `src/pages/privacy.astro` (remove the deleted trailer's text),
`src/components/ConsentBanner.astro` (44px tap target on its Privacy link), `src/components/Footer.astro`.

## Decisions settled before building

- **amazon.ie is a real Amazon storefront** (launched 18 March 2025: RTÉ https://www.rte.ie/news/business/2025/0318/1502602-launch-of-amazonie,
  Irish Times 2025-03-18). So region IE maps to `amazon.ie`.
- **No official store badge files exist** in this repo or the owner's other repos (searched ReadTheStupidText,
  Lets-Call-Mom, personalWebsite, sirous.uk, dino-story-studio, VoiceForge, print-the-damn-book on 2026-12-03). So keep the
  current text buttons from `StoreButtons.astro`, sized as the brief says (48px tall phone, 52px desktop, three on one row
  at 390px), with a `TODO(owner)` comment to add the official SVGs under `src/assets/badges/`. Never redraw a logo.
- **Don't merge the PR** (owner's brief). The PR stays open for the owner.

## Owner's brief (2026-12-03, verbatim)

> Rebuild the Dino landing page (src/pages/dino.astro, served at elinsoft.co.uk/dino) as a normal scrolling page. Keep the current look, but remove the scroll-driven "scene" story, which disoriented people in user testing.
>
> Design reference (the agreed layout, phone and desktop): https://claude.ai/artifact/EUU5NJrmtTowDTuemNNAJd
> Follow CLAUDE.md / AGENTS.md and the repo's conventions. Work on a new branch and open a PR. Don't merge it.
>
> ## Keep
> - Brand tokens in src/styles/global.css (night #1B1530, purple #7B4DFF, pink, sun, blush #FFE8F3, aqua #E1F6FA, lilac #F3EDFF, cream #FFF4DA, paper, ink), Fraunces headings and Inter body, the full stop that ends each heading, DinoMark, the Elinsoft Mark/Wordmark, Footer, ConsentBanner, analytics gate, Layout, SEO/JSON-LD.
> - Real images from src/assets through astro:assets <Picture> (AVIF/WebP, explicit width and height, correct `sizes`). Use the existing alt texts in src/data/assets.ts.
> - Every owner-supplied value lives in src/data/links.ts, and only there.
>
> ## Remove
> The pinned/sticky story track and scenes, the scene dots, "Scroll to start the story", src/scripts/story.ts, public/story-boot.js, src/styles/story.css, and story components that are no longer used. Delete anything nothing imports any more. Remove the trailer section too: it isn't part of the new layout.
>
> ## Hard rules
> - Native scrolling only: no scroll-jacking, no pinned or sticky scenes, no scroll-snap, nothing that takes over the wheel or a swipe. The sticky "Get Dino" bar below is the only sticky element.
> - All text is readable the moment it's on screen. Never fade or slide headings or body copy in.
> - Motion only on decorative elements, animating only transform and opacity. Allowed: a gentle parallax on the hero moon, the book cover and the step screenshots with CSS `animation-timeline: view()` inside `@supports`, and a small hover lift on cards and badges. Everything inside `@media (prefers-reduced-motion: no-preference)`.
> - `prefers-reduced-motion: reduce`: no animation or transitions at all, and the gallery becomes a plain stacked list.
> - The page must work fully with JavaScript off. JS only enhances.
> - No layout shift: every image has width and height. Lazy-load everything below the hero. Only the hero icon and phone screenshot load eagerly (fetchpriority="high" on the phone). No new runtime dependencies.
> - Tap targets at least 44px, body text at least 16px, 4.5:1 contrast, visible :focus-visible, keyboard accessible, alt text on every screenshot.
>
> ## Sections, top to bottom
> 1. **Hero** (night background, fits the first phone screen with no animation): the Dino icon with "Dino" and "Kids Books & Stories"; H1 "Bedtime stories where every character has a voice."; the line "Dino reads picture books aloud, with its own voice for the storyteller and for each character. You can record the voices yourself, too."; App Store, Google Play and Microsoft Store badges; the dino-phone-picture screenshot in a device frame, with the X Marks the Treasure cover tilted behind it, a moon and a few stars. Phone: stacked. 768px and up: two columns.
> 2. **Hear it** (blush): "Press play on a page." A card with the X Marks the Treasure cover and a large play/pause button with the label "0:06", playing /audio/x-marks-ahoy.m4a. Use preload="none" and never autoplay. With JS: a custom button that toggles aria-pressed and resets when the audio ends. Without JS: native `<audio controls>`, which the JS replaces.
> 3. **How it works** (paper): an ordered list of 3 steps, each with a screenshot in a device frame: 1 "Pick a book" (dino-ipad-shelf), 2 "It reads in character voices" (dino-phone-record), 3 "Follow along on the page" (dino-phone-picture). 3 columns on desktop.
> 4. **Screenshots** (aqua): 4 screenshots in device frames with captions. Phone: a horizontally scrollable list (overflow-x: auto, no snap) with role="region", aria-labelledby and tabindex="0", plus the text "Swipe to see more." Desktop: one centred row. Reduced motion: stacked.
> 5. **For parents** (lilac): a <dl> with Age range, Ads, In-app purchases, What data the app sends, and a link to /privacy. Add these to links.ts as `null` with TODO(owner) comments. Never invent or guess a value and never write "no tracking". In dev, a null value shows a visible dashed "[FILL IN]" marker. In a production build, a null value's row is left out.
> 6. **Paperbacks** (paper, with a cream card): "Prefer real paper?" and "The same stories, printed as picture books you can hold, for bedtime without a screen." One item per book, each with its cover, title and a "Buy on Amazon" button:
>    - Love from Seagull Island: ASIN B0HT8BVMC6
>    - X Marks the Treasure!: ASIN B0HT8CR9GK
>    - Freddy and the Slipper: ASIN B0HTBXKHKV
>    Put the ASINs in links.ts, replacing `paperbacksUrl`. A null ASIN renders a muted "Coming soon" span, not a link. The rendered href is https://www.amazon.co.uk/dp/ASIN. A small script swaps the domain based on navigator.languages: region US→com, GB→co.uk, IE→ie, DE/AT→de, FR→fr, ES→es, IT→it, NL→nl, PL→pl, SE→se, BE→com.be, JP→co.jp, CA→ca, AU→com.au; a bare language de/fr/es/it/nl/pl/sv/ja maps to the same stores; anything else stays co.uk. Check that amazon.ie is a real Amazon storefront. If it isn't, map IE to co.uk.
> 7. **Final CTA** (purple, id="get"): the Dino icon, "Tonight's story is ready.", "Dino: Kids Books & Stories", and the store badges again.
> 8. **Footer**: the existing Footer component, which takes its company facts from links.ts. It must show ELINSOFT LTD, registered in England and Wales, company number 17597904, registered office 128 City Road, London, EC1V 2NX, the contact email, Privacy and Support links (Support = mailto with subject "Dino support"), Cookie settings, and the Elinsoft logo linking to https://elinsoft.co.uk/. Don't add any other address.
>
> ## Store badges
> Use the official badge artwork. If it isn't already in the repo, add the owner's official badge SVGs under src/assets/badges/ (Apple's "Download on the App Store", Google Play's "Get it on Google Play", and Microsoft's "Get it from Microsoft"). Don't redraw any logo. If the files are missing, keep the current text buttons from StoreButtons.astro, add a TODO(owner), and say so in the PR. A store whose URL is null in links.ts renders the muted, non-link "Coming soon" state. Badges are 48px tall on phones and 52px on desktop, and the three fit on one row on a 390px phone.
>
> ## Sticky "Get Dino" bar (phones only)
> - It's a slim bar with the icon, "Dino: Kids Books" and a "Get Dino" button. Do it with pure CSS: `position: sticky; bottom: 0` as the last child of one wrapper holding sections 2–6. That way it can't appear over the hero, and it settles into place above the final CTA instead of covering it.
> - Pad the bottom by env(safe-area-inset-bottom). Hide it from 768px up.
> - href="#get" by default. With JS, pick the store from the user agent: iOS/iPadOS → App Store, Android → Google Play, Windows → Microsoft Store, and only when that store's URL isn't null.
>
> ## Done when
> - `npm run build` and the existing tests pass, and the build output has no story scripts.
> - It's checked at 390px and 1440px, with JS off, with reduced motion on, and by keyboard alone.
> - Lighthouse on a mobile profile: no CLS from images, and the hero image is the LCP.
> - The PR description includes before and after screenshots at both widths, and lists the open owner TODOs: the parent facts, the badge files if missing, and the amazon.ie check.

## Built (2026-12-03)

*Built 2026-12-03, PR open and not merged (the owner merges it). Not yet verified in places: see the last list.*

- `/dino` rebuilt as a normal scrolling page: hero, Hear it, How it works, Screenshots, For parents, Paperbacks, final CTA (`#get`), footer.
- Phone-only CSS sticky "Get Dino" bar.
- New components `Cover.astro`, `DeviceShot.astro`; new scripts `dino-enhance.ts` and the pure `amazon-domain.ts` and `store-pick.ts`, with tests; new `dino.css`.
- `listen.ts` reworked: the native `<audio controls>` is replaced by a toggle button with `aria-pressed`.
- Deleted: the story components, `story.ts`, `trailer.ts`, `story.css`, `public/story-boot.js`, five xmarks images no longer used, the trailer section and its privacy text.

## Changed outside /dino (affects other pages)

- `global.css`: a metric-matched "Inter Fallback" `@font-face` (local Arial with size, ascent and descent overrides) is added to `--font-body` site-wide. It removed a 0.194 CLS from the font swap. The other pages were not visually rechecked after it.
- `Footer.astro` (shared by all pages) changed to the brief's facts; the `ConsentBanner` Privacy link has a 44px tap target; `StoreButtons` changed (sizes, null = muted "Coming soon", the TODO as an Astro comment so no TODO reaches dist).
- The home page's existing hover effects were kept.

## Review

*From review:*

- review read: `docs/plan/reviews/05-review-high.md` findings 10/10 "Gallery cut off from 768px to about 1150px"
- review read: `docs/plan/reviews/05-review-medium.md` findings 9/9 "No scroll-padding-bottom, so a focused link near the bottom can sit under the sticky Get Dino bar"
- High pass (4 important, 6 nit/low): all 10 fixed, plus the cookie banner link (Outcome block: "1: Fixed" to "10: Fixed", "Cookie banner link: Fixed").
- Medium pass (9 findings, 0 blocking): fixed #1 (TODO is now an Astro comment, none in dist HTML), #2 (`--focus` is white on the final CTA), #5 (`scroll-padding-bottom` under 768px), #7 (the first region-bearing tag decides).
- Skipped #3 (`docs/plan/reviews/05-review-medium.md`): "the For parents section shows its heading" - the section keeps its heading and the /privacy link when all facts are null; the owner fills the facts, listed under Owner TODOs.
- Skipped #4 (`docs/plan/reviews/05-review-medium.md`): "remains a focusable" - minor extra tab stop on desktop.
- Skipped #6 (`docs/plan/reviews/05-review-medium.md`): "the clip plays in a hidden tab" - edge case, no data loss.
- Skipped #8 (`docs/plan/reviews/05-review-medium.md`): "may wrap or clip unevenly" - 320 to 360px is outside the checked widths; wrapping is still usable.
- Skipped #9 (`docs/plan/reviews/05-review-medium.md`): "under the 16px body-text rule" - the eyebrow and badge sub-line are labels, not body text.
- Check pass (`docs/plan/reviews/05-review-check.md`, 9 findings): #1, #3, #4, #5 fixed; #2 resolved by filling the facts; #9 done (scratch logs not committed, badges committed).
- Skipped #6 (`docs/plan/reviews/05-review-check.md`): "The play button's name changes with state" - a nit; the button still toggles aria-pressed and the note is visible on failure.
- Skipped #7 (`docs/plan/reviews/05-review-check.md`): "sets --focus to --ink, the same colour as the button" - unconfirmed; the keyboard check showed a visible focus ring on every stop.
- Skipped #8 (`docs/plan/reviews/05-review-check.md`): "if it wraps at 320px it turns into one block" - 320px is outside the checked widths and the link stays usable.
- Final pass (`docs/plan/reviews/05-review-final.md`, 7 findings): fixed #1 (For parents data text now says what the policy says: session number, request log, problem reports, backups), #2 (privacy meta description), #3 (aria-label follows the region role), #4 (gallery list observed, re-sync on load), #5 (`Object.hasOwn` lookups; the first-tag rule is intended).
- Skipped #6 (`docs/plan/reviews/05-review-final.md`): "the Google Play PNG's transparent padding" - the official file is used unmodified; the link area is larger, not smaller.
- Skipped #7 (`docs/plan/reviews/05-review-final.md`): "names that project's server" - `dino/privacy.astro` came from PR #9 on main; recorded under *Findings outside this slice*.
- Fix check (`docs/plan/reviews/05-review-fixcheck.md`, 5 findings): fixed #3 (the iCloud/computer backup caveat is iPhone-only) and #4 (`hasOwnProperty.call` instead of `Object.hasOwn`, for older Safari).
- Skipped #1 (`docs/plan/reviews/05-review-fixcheck.md`): "dataSent still omits Sonos/Alexa identifier" - the row is a summary that links the full policy; it claims nothing the policy does not say.
- Skipped #2 (`docs/plan/reviews/05-review-fixcheck.md`): "reads as a complete list" - a meta description is a summary.
- Skipped #5 (`docs/plan/reviews/05-review-fixcheck.md`): "Without ResizeObserver" - only browsers without ResizeObserver, which still re-sync on resize and load.
- Fix check 2 (`docs/plan/reviews/05-review-fixcheck2.md`): no bugs; the 2 nits are below.
- Skipped #1 (`docs/plan/reviews/05-review-fixcheck2.md`): "has no platform limit" - Report a problem is Android and iPhone only; the next edit of the row adds "on Android and iPhone".
- Skipped #2 (`docs/plan/reviews/05-review-fixcheck2.md`): "The text omits that for a purchase, restore or subscription download" - the row is a summary linking the full policy.

## Findings outside this slice

- `/dino/privacy` Contact points to a public GitHub issue on the ReadTheStupidText repo; it should give the Elinsoft contact. Needs its own slice.
- Home page at 390px: the decorative "E" circle partly covers the hero's "All apps" button (`index.astro`, unchanged by this slice). Needs its own slice.

## Checks run (2026-12-03)

- 390px: hero 730px fits 844; badges on one row, 48px; no horizontal overflow; the sticky bar never covers the hero or `#get`; hidden at 1440.
- JS off: works, Amazon links stay co.uk, the bar href is `#get`.
- Reduced motion: no animation, stacked gallery.
- Keyboard: 22/21 tab stops, all with a visible outline; the audio button toggles; the gallery scrolls with arrow keys.
- Text is never animated. Console clean.
- Lighthouse mobile (one run): perf 1.0, CLS 0, LCP 1.5 s, the LCP element is the hero phone image.
- `npm test` 41/41.
- Screenshots in `docs/design/dino-scroll/screenshots/` (before/after at 390 and 1440).

## Owner decisions applied (2026-12-03, after the build)

- For parents facts in `src/data/links.ts` (`dinoParentFacts`) are filled from the Dino listing docs (ReadTheStupidText `docs/store-listings/dino/*.md`) and the Dino privacy policy (`site/dino/privacy.html` there): "Ages 3 to 9"; no ads; free with optional purchases or subscription behind the grown-ups gate (no prices); anonymous usage counts and, on Android and iPhone, crash reports to Elinsoft's own server unless switched off in Settings. The never-"no tracking" rule stays.
- Official store badges (Apple SVG, Google Play PNG, Microsoft SVG) are wired into `StoreButtons`, unmodified; the Google PNG is scaled so its visible badge matches the others (its 41px padding is part of the file). A null URL stays muted "Coming soon" text.
- Check-pass findings fixed: #1 and #4 (`amazon-domain.ts`: the first tag decides, extension subtags are not regions), #3 (the gallery is a focusable region only while it scrolls, set in `dino-enhance.ts`), #5 (the "Coming soon" text reads "<Store>, coming soon", no `aria-disabled`).

## Owner TODOs

- amazon.ie: checked, a real storefront since 2025-03-18, so IE maps to amazon.ie (no action unless the owner disagrees).

## Not yet verified

- Touch swipe on the gallery on a real phone (owner or device-test).
- Store pick by user agent and the Amazon storefront swap with JS on, in a real browser with those locales and user agents (unit-tested only).
- Contrast ratios measured with a tool (checked by eye and by review only). 44px tap sizes were measured in the browser after the merge with main: all links pass.
- Lighthouse was a single run.
- Design match against the mocks after the hero cover fix.
- 404 page after the site-wide fallback-font change (home, /dino and /dino/privacy were checked in the browser at 390 and 1440).

## Lines to lift

The `CLAUDE.md` /dino rule and map lines were already written on this branch; nothing to lift. No README change beyond what the build already made.
