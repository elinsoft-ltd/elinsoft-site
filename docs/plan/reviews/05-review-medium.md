9 findings (0 blocking). Reviewed worktree: D:\elinsoft-site-worktrees\dscroll

Level medium, base 029469a435f3eb400b743af75456217c81ee1b2d, working tree plus untracked files. The four high-pass fixes held: gallery wraps from 768px, privacy trailer text removed, audio pause listener resets the button, hero art area fits. CSP and docs no longer mention YouTube. No tests or build were run; the dist check read an existing build. Note: some line numbers from the fork are approximate (dino.css, dino.astro 128); the excerpts below show the nearest cited code, and the named selector or attribute locates the spot.

1. src/components/StoreButtons.astro:32, important. The multi-line TODO(owner) HTML comment is emitted into built HTML (dist/dino.html and dist/index.html contain it twice), so it ships to production and changes the home page markup vs origin/main. Move it into a frontmatter `//` comment or links.ts.
Failure: View Source on / shows the owner TODO; index.astro no longer renders as on origin/main.
```
30: ---
31: 
32: <!--
33:   TODO(owner): no official store badge artwork exists in this repo yet. Add Apple's "Download on the App Store", Google
34:   Play's "Get it on Google Play" and Microsoft's "Get it from Microsoft" SVGs under src/assets/badges/ and swap them in
35:   here (48px tall on phones, 52px from 768px). Never redraw a logo.
36: -->
37: <ul class:list={['stores', `stores--${tone}`, badges && 'stores--dino']} aria-label={badges ? 'Download Dino' : undefined}>
```

2. src/styles/dino.css (`.on-dark` --focus and `.cta .stop`, near line 640), nit. Sun yellow #ffc22e on purple #7b4dff is about 2.99:1, under 3:1 for the focus ring and the large-text full stop on the final CTA panel. Use #fff for --focus on .cta and a lighter .stop colour.
Failure: keyboard user sees a faint focus ring on the final store buttons.
```
(see dino.css `.cta` / `.on-dark` rules; nearest excerpt)
551: .cta p {
552:   margin-top: 10px;
553:   color: #fff;
554: }
555: 
556: .cta .stores {
557:   justify-content: center;
558:   margin-top: 28px;
559: }
```

3. src/pages/dino.astro:189-196, nit. With all dinoParentFacts null the For parents section shows its heading "What to know before you download." and a privacy link but no facts (only the list is guarded). Guard the whole section or fill owner values.
Failure: live page promises facts then shows none.
```
188:       </ul>
189:       </div>
190:     </section>
191: 
192:     <!-- 5. For parents -->
193:     <section class="parents sec" aria-labelledby="par-h">
194:       <div class="wrap">
195:         <p class="eyebrow eyebrow--purple">For parents</p>
196:         <h2 class="h2" id="par-h">What to know before you download<span class="stop">.</span></h2>
```

4. src/pages/dino.astro (gallery wrapper, role=region tabindex=0, near line 128 of the cited area), nit. From 768px and under reduced motion the gallery does not scroll but remains a focusable "scrollable" tab stop. Set tabindex from script only when scrollWidth > clientWidth.
Failure: desktop keyboard user tabs onto an empty region.
```
(wrapper is the element above `</ul></div>` at lines 188-189; excerpt)
186:         }
187:       </ul>
188:       </div>
189:     </section>
```

5. src/styles/dino.css (sticky bar, near line 556), nit. No scroll-padding-bottom, so a focused link near the bottom can sit under the sticky Get Dino bar. Add about 72px scroll-padding-bottom on phones.
Failure: Tab to the Amazon button or privacy link leaves it hidden behind the bar.
```
556: .cta .stores {
557:   justify-content: center;
558:   margin-top: 28px;
559: }
```

6. src/scripts/listen.ts:79, nit. visibilitychange only stops audio when !audio.paused; hidden during the loading phase, play() resolves later and the clip plays in a hidden tab. Also treat aria-busy as active.
Failure: press play on a slow connection, switch apps, audio starts anyway.
```
74:       if (error instanceof DOMException && error.name === 'AbortError') return;
75:       fail();
76:     });
77:   });
78:   document.addEventListener('visibilitychange', () => {
79:     if (document.hidden && !audio.paused) {
80:       rewind(audio);
81:       settle(false);
82:     }
83:   });
84:   audio.hidden = true;
85:   button.hidden = false;
86: }
```

7. src/scripts/amazon-domain.ts:41, nit. A region-less tag such as plain `en` maps to nothing, so the loop continues to a later non-English tag.
Failure: ['en','de'] returns amazon.de for a UK user instead of amazon.co.uk.
```
40: /** The Amazon domain suffix ("co.uk", "de", ...) for the first language tag that maps to a store; co.uk otherwise. */
41: export function amazonDomain(languages: readonly (string | null | undefined)[]): string {
42:   for (const tag of languages) {
43:     if (!tag) continue;
44:     const parts = tag.split('-');
45:     const region = regionOf(parts);
46:     if (region && BY_REGION[region]) return BY_REGION[region];
47:     const byLanguage = BY_LANGUAGE[parts[0].toLowerCase()];
48:     if (byLanguage) return byLanguage;
```

8. src/components/StoreButtons.astro:129-138, nit. At 320-360px the three nowrap badges get about 112px each; "Microsoft Store" at 16px may wrap or clip unevenly. Needs a 320px check.
Failure: uneven badge row on small phones.
```
126:     min-width: 0;
127:   }
128: 
129:   .stores--dino .store {
130:     display: flex;
131:     min-height: 48px;
132:     padding: 6px 7px;
133:     height: 100%;
134:     flex-direction: column;
135:     justify-content: center;
136:     align-items: flex-start;
137:     border-radius: 10px;
138:     background: #000;
```

9. src/styles/global.css:160, nit. .eyebrow is 0.8125rem (13px) and .stores--dino .store__small is 0.75rem (12px) on desktop, under the 16px body-text rule. Raise to 1rem on /dino or confirm they count as labels.
Failure: small text on /dino below the stated minimum.
```
155: /* The full stop that ends every brand heading. */
156: .stop {
157:   color: var(--blue);
158: }
159: 
160: .eyebrow {
161:   font-size: 0.8125rem;
162:   font-weight: 800;
163:   letter-spacing: 0.14em;
164:   text-transform: uppercase;
165: }
```

Reviewed files:
public/_headers cb37ed4536b3fb88fb585e84d4f52dc683b78786
public/story-boot.js deleted
src/assets/xmarks-back-cover.jpg deleted
src/assets/xmarks-page-1.jpg deleted
src/assets/xmarks-page-2.jpg deleted
src/assets/xmarks-page-3.jpg deleted
src/assets/xmarks-spread.jpg deleted
src/components/ConsentBanner.astro 22a0876df35eb9fc8a08b46da02f9579ca57ac18
src/components/Cover.astro a8611654b07fd545161ddaf9f7fcd8c2b0c2f2c6
src/components/DeviceShot.astro 738987d30563a0efa045cb70cd3724f327d6e35a
src/components/Footer.astro d563c89c4e301650e620239091d697798c4f1860
src/components/StoreButtons.astro 134260f69f39c62850a87c817fc41acb279c46ec
src/components/story/Book.astro deleted
src/components/story/Devices.astro deleted
src/components/story/Moon.astro deleted
src/components/story/RecordPhone.astro deleted
src/components/story/Waves.astro deleted
src/data/assets.ts fdfe5022292e92a87f530c1b9e1e17229e8742a8
src/data/links.ts 71d3d7ae9bc3ee07520d188a372937ddd76605a5
src/pages/dino.astro c49f96b31671b8b7e5d43ebfb08423df6031e118
src/pages/privacy.astro 81019217de033b95cfcbc130ee66028de2dd6e3a
src/scripts/amazon-domain.ts 362a244174cabac33864505055fcb35e65243c53
src/scripts/dino-enhance.ts e52173617916e4915b8dc3e778fc4a2a62bc47ec
src/scripts/listen.ts 456495500d677e4ea8c9c40fdbfa873988739623
src/scripts/store-pick.ts 616ba640639c6e5255ab66e96e3bddce52ad7cee
src/scripts/story.ts deleted
src/scripts/trailer.ts deleted
src/styles/dino.css b517144d54c7c78fdf0c211164e0a477dbed71f4
src/styles/story.css deleted
tests/amazon-domain.test.ts cac4d5865df38283df30c1fdb9587e4ce3292009
tests/store-pick.test.ts 8e9524abec203964f273a0b6c150c70a9b672a3b

## Outcome

1: Fixed (comment is now a `{/* */}` Astro comment; no TODO in dist HTML)
2: Fixed (`.page-dino .cta` sets --focus to #fff; brand fills and the full stop untouched)
3: Not fixed - the section keeps its heading and the /privacy link when all facts are null; the owner fills the facts, listed as a PR TODO
4: Not fixed - minor extra tab stop on desktop
5: Fixed (scroll-padding-bottom under 768px with env(safe-area-inset-bottom))
6: Not fixed - edge case, no data loss
7: Fixed (first region-bearing tag decides; otherwise only the first tag's bare language)
8: Not fixed - 320 to 360px is outside the checked widths; wrapping is still usable
9: Not fixed - the eyebrow and badge sub-line are labels, not body text
