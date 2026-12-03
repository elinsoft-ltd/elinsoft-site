9 findings (0 blocking, 3 important). Reviewed worktree: D:\elinsoft-site-worktrees\dscroll

Level medium check pass, base 029469a435f3eb400b743af75456217c81ee1b2d, HEAD e25bbb8 plus untracked files. The fixes for medium #1 (TODO comment out of built HTML), #2 (white focus on .cta), #5 (scroll-padding-bottom) and the hero cover held. Read only; no build or tests run. The fork read the whole diff; the changed-file list below comes from reviewed-files.mjs.

1. src/scripts/amazon-domain.ts:46-49, important. The medium #7 fix sends ["de","en-US"] to amazon.com.
Failure: Firefox and many browsers report a German-first user as ["de","en-US"]. The loop skips the region-less first tag, finds en-US, returns "com". A German reader gets amazon.com. tests/amazon-domain.test.ts locks in the same rule for ['en','en-US','de'] -> com. Fix: let the first tag decide (its region, else its mapped bare language); only look at later tags when the first tag maps to nothing.
```
35: /** The region subtag of a language tag ("en-GB", "zh-Hant-TW"): the first two-letter subtag after the language. */
36: function regionOf(parts: string[]): string | undefined {
37:   return parts.slice(1).find((part) => /^[a-z]{2}$/i.test(part))?.toUpperCase();
38: }
39: 
40: /**
41:  * The Amazon domain suffix ("co.uk", "de", ...): the first tag that has a region decides (an unmapped region falls
42:  * back to that tag's own language, e.g. de-CH gives de, then co.uk). With no region on any tag, only the first tag's bare language counts, so ["en", "de"] stays on co.uk.
43:  */
44: export function amazonDomain(languages: readonly (string | null | undefined)[]): string {
45:   const tags = languages.filter((tag): tag is string => Boolean(tag)).map((tag) => tag.split('-'));
46:   for (const parts of tags) {
47:     const region = regionOf(parts);
48:     if (region) return BY_REGION[region] ?? BY_LANGUAGE[parts[0].toLowerCase()] ?? DEFAULT_AMAZON_DOMAIN;
49:   }
50:   const first = tags[0];
51:   return (first && BY_LANGUAGE[first[0].toLowerCase()]) || DEFAULT_AMAZON_DOMAIN;
52: }
```

2. src/pages/dino.astro:193-208, important (carried from medium #3, left unfixed by decision). The For parents section shows its heading and privacy link but no facts when every dinoParentFacts value is null (production build drops null rows).
Failure: /dino says "What to know before you download." and then only "Read the privacy policy". Fix: guard the whole section on facts.length > 0, or the owner fills the values before ship.
```
35: // A null fact is a visible dashed marker in dev and no row at all in a production build.
36: const facts = [
37:   { label: 'Age range', value: dinoParentFacts.ageRange },
38:   { label: 'Ads', value: dinoParentFacts.ads },
39:   { label: 'In-app purchases', value: dinoParentFacts.inAppPurchases },
40:   { label: 'What data the app sends', value: dinoParentFacts.dataSent },
41: ].filter((fact) => fact.value !== null || import.meta.env.DEV);
...
193:     <!-- 5. For parents -->
194:     <section class="parents sec" aria-labelledby="par-h">
195:       <div class="wrap">
196:         <p class="eyebrow eyebrow--purple">For parents</p>
197:         <h2 class="h2" id="par-h">What to know before you download<span class="stop">.</span></h2>
198:         {
199:           facts.length > 0 && (
200:             <dl class="facts">
...
207:         }
208:         <a class="textlink" href="/privacy">Read the privacy policy</a>
```

3. src/pages/dino.astro:170, important (accessibility; carried from medium #4, left unfixed). The gallery wrapper is always role="region" tabindex="0" but from 768px and under reduced motion it does not scroll.
Failure: A desktop keyboard user tabs onto an empty "Screenshots, scrollable" stop; the arrow keys do nothing. Fix: set tabindex in dino-enhance.ts only when scrollWidth > clientWidth, and re-check on resize.
```
162:     <section class="gallery sec" aria-labelledby="gal-h">
163:       <div class="wrap">
164:         <p class="eyebrow eyebrow--teal">Screenshots</p>
165:         <h2 class="h2" id="gal-h">On phone, tablet and Windows<span class="stop">.</span></h2>
166:         <p class="swipe-hint">Swipe to see more.</p>
167:       </div>
168:       <div class="gal-scroll" role="region" aria-label="Screenshots, scrollable" tabindex="0">
169:       <ul class="gal">
```

4. src/scripts/amazon-domain.ts:37, nit. regionOf also reads two-letter subtags inside -u- and -x- extensions.
Failure: ["de-u-ca-gregory"] gives region CA, so amazon.ca instead of amazon.de. Fix: stop scanning at the first single-character subtag.
(Excerpt: see finding 1, lines 35-38.)

5. src/components/StoreButtons.astro:47, nit (accessibility). The "coming soon" item is a span with aria-disabled="true"; a generic span has no role that supports it. The name reads "Coming soon Microsoft Store" with the status first.
Failure: A screen reader gets no disabled state and a confusing label. Fix: drop aria-disabled; put ", coming soon" after the name in visually hidden text.
```
36:   {
37:     items.map((item) => (
38:       <li>
39:         {item.url ? (
40:           <a class="store" href={item.url} rel="noopener">
41:             {item.small && <span class="store__small">{item.small}</span>}
42:             <span class="store__name">{item.name}</span>
43:           </a>
44:         ) : (
45:           <span class="store store--off" aria-disabled="true">
46:             <span class="store__small">Coming soon</span>
47:             <span class="store__name">{item.name}</span>
48:           </span>
49:         )}
```
(Line numbers in this excerpt are offset by the frontmatter; the cited attribute is the one on the "store--off" span, about line 47 of the file.)

6. src/scripts/listen.ts:17-27, nit (accessibility). The play button's name changes with state (time text becomes "Loading...") while aria-pressed also toggles; the failure note is un-hidden and filled in the same tick, so many screen readers do not announce it.
Failure: A screen-reader user on a slow network hears the name flip to "Loading..."; a failed clip's message may never be spoken. Fix: keep the label fixed, put the time and loading text in an aria-hidden span, and keep the role="status" element always in the DOM, changing only its text.
```
5: const LABEL_IDLE = '0:06';
6: const LABEL_LOADING = 'Loading...';
7: const MESSAGE_FAILED = 'Sorry, the clip could not play. Press play to try again.';
...
17: function setPressed(parts: Parts, pressed: boolean): void {
18:   parts.button.setAttribute('aria-pressed', String(pressed));
19:   parts.button.removeAttribute('aria-busy');
20:   parts.time.textContent = LABEL_IDLE;
21: }
22: 
23: function showNote(parts: Parts, message: string): void {
24:   if (!parts.note) return;
25:   parts.note.textContent = message;
26:   parts.note.hidden = message === '';
27: }
```

7. src/styles/dino.css:244, nit (unconfirmed, needs a contrast check). .play sets --focus to --ink, the same colour as the button; the outline is drawn offset, so it only shows if the card behind contrasts with it. No rule states the intended ring colour per surface.
Failure: If the ring fails 3:1 against the card behind it, keyboard focus on the play button is hard to see (WCAG 1.4.11).
```
234:   min-height: 64px;
235:   padding: 8px 22px 8px 8px;
236:   border: 0;
237:   border-radius: 999px;
238:   background: var(--ink);
239:   color: #fff;
240:   font-weight: 600;
241:   font-size: 18px;
242:   text-align: left;
243:   cursor: pointer;
244:   --focus: var(--ink);
245: }
```

8. src/components/ConsentBanner.astro:51-54, nit. The privacy link becomes inline-block with 12px padding and -12px margin; if it wraps at 320px it turns into one block and changes the line breaking.
Failure: At 320px the link may jump to its own line and make the banner taller. 320 to 360px was not in the checked widths.
```
48:   .consent__text a {
49:     color: var(--purple-text);
50:     text-underline-offset: 3px;
51:     /* 44px tap target; the negative margin gives the height back so the banner looks the same. */
52:     display: inline-block;
53:     padding-block: 12px;
54:     margin-block: -12px;
55:   }
```

9. tmp_build.out, tmp_check.out, tmp_test.out (worktree root), nit. Untracked scratch logs; a `git add -A` in ship-branch would commit them. Also the untracked directory src/assets/badges/ (app-store.svg, google-play.png, microsoft-store.svg) is not in HEAD; it was not reviewed (binary and vector artwork, no code) and is nothing in StoreButtons.astro uses it yet. Fix: delete the .out files before shipping; commit or remove badges/ on purpose.
```
tmp_build.out
tmp_check.out
tmp_test.out
src/assets/badges/app-store.svg
src/assets/badges/google-play.png
src/assets/badges/microsoft-store.svg
```

Reviewed files:
public/_headers cb37ed4536b3fb88fb585e84d4f52dc683b78786
public/story-boot.js deleted
src/assets/badges/app-store.svg 072b425a1ab785ee7143f0f0fba305f55bfb9678
src/assets/badges/google-play.png 131f3acaa252a863c3b694d0f522ea750aebd81c
src/assets/badges/microsoft-store.svg f3953abc4f416ad7d6ce0320539d005322dad2d4
src/assets/xmarks-back-cover.jpg deleted
src/assets/xmarks-page-1.jpg deleted
src/assets/xmarks-page-2.jpg deleted
src/assets/xmarks-page-3.jpg deleted
src/assets/xmarks-spread.jpg deleted
src/components/ConsentBanner.astro 22a0876df35eb9fc8a08b46da02f9579ca57ac18
src/components/Cover.astro a8611654b07fd545161ddaf9f7fcd8c2b0c2f2c6
src/components/DeviceShot.astro 738987d30563a0efa045cb70cd3724f327d6e35a
src/components/Footer.astro d563c89c4e301650e620239091d697798c4f1860
src/components/StoreButtons.astro 5ec48fef94251afa5da5eab6cc5fc9d6d5078f31
src/components/story/Book.astro deleted
src/components/story/Devices.astro deleted
src/components/story/Moon.astro deleted
src/components/story/RecordPhone.astro deleted
src/components/story/Waves.astro deleted
src/data/assets.ts fdfe5022292e92a87f530c1b9e1e17229e8742a8
src/data/links.ts 71d3d7ae9bc3ee07520d188a372937ddd76605a5
src/pages/dino.astro c49f96b31671b8b7e5d43ebfb08423df6031e118
src/pages/privacy.astro 81019217de033b95cfcbc130ee66028de2dd6e3a
src/scripts/amazon-domain.ts 9d215713a6de949d516755bd5f1ee1f41617c541
src/scripts/dino-enhance.ts e52173617916e4915b8dc3e778fc4a2a62bc47ec
src/scripts/listen.ts 456495500d677e4ea8c9c40fdbfa873988739623
src/scripts/store-pick.ts 616ba640639c6e5255ab66e96e3bddce52ad7cee
src/scripts/story.ts deleted
src/scripts/trailer.ts deleted
src/styles/dino.css 556a25e1152378504e11442d3c0ac27910945a1e
src/styles/global.css 7549cfe56ae2509f28febb2ef903e352e457be14
src/styles/story.css deleted
tests/amazon-domain.test.ts 0d6612ead9dc18bfa94adcd6785db8e7ae18bbb6
tests/store-pick.test.ts 8e9524abec203964f273a0b6c150c70a9b672a3b
