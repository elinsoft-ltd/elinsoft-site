Verdict: 4 important, 6 nit/low. Reviewed worktree: D:\elinsoft-site-worktrees\dscroll

Level high, slice 5 (/dino native scroll), working tree plus untracked files against merge-base 029469a (origin/main). The fork ran `npm test` (40 of 40 pass) and `npm run build` (succeeds), and measured in a browser. Checked and fine: Amazon domain map and fallbacks match the slice text exactly (IE to ie, AT to de, BE to com.be, JP/ja to co.jp, sv to se, anything else co.uk), store-pick UA logic matches (iPhone/iPad/iPod, iPadOS as touch Macintosh, Android, Windows, only when the URL is non-null), null store and null ASIN render "Coming soon" non-links, owner values only in src/data/links.ts as null with TODO(owner), built dino.html has no inline script or style="" attribute, fetchpriority="high" on the hero phone, only hero icon and phone eager, no scroll-snap, sticky bar is the only sticky element, reduced motion block removes animation and transitions and stacks the gallery, no invented values, only the registered office address. Scope and parity: no new locale or owner step; the site has no Android/iOS code. No loading-state issue: the audio clip shows "Loading..." after 500 ms and a second press cancels. No build-tool or analytics change.

## 1. src/styles/dino.css:650-655 (also 7-10), important. Gallery cut off from 768px to about 1150px

From 768px `.gal` is `overflow: visible; flex-wrap: nowrap; justify-content: center`. Its four fixed-width items (190 + 190 + 340 + 340 + gaps) need about 1100px plus padding. `.page-dino main` has `overflow-x: clip`, so the overflow is hidden and cannot be scrolled. Violates "Desktop: one centred row" at tablet widths and the content-reachable rule.

Failure scenario: at 900px the first screenshot sits at x=-111 to 79 (half off the left edge) and the last is cut off on the right; a tablet, small laptop or phone in landscape loses part of two of four screenshots with no way to scroll. At 1440px the row is 4px wider than its box.

File src/styles/dino.css, lines 640-670:

```
640:   }
641: 
642:   .step__shot {
643:     align-self: end;
644:   }
645: 
646:   .step__shot--phone {
647:     width: 230px;
648:   }
649: 
650:   .gal {
651:     flex-wrap: nowrap;
652:     justify-content: center;
653:     padding: 6px 48px 0;
654:     overflow: visible;
655:   }
656: 
657:   .gal__phone {
658:     width: 190px;
659:   }
660: 
661:   .gal__wide {
662:     width: 340px;
663:   }
664: 
665:   .swipe-hint {
666:     display: none;
667:   }
668: 
669:   .facts {
670:     grid-template-columns: repeat(2, minmax(0, 1fr));
```

Fix: wrap to a 2x2 grid or `flex-wrap: wrap` from 768px, or keep `overflow-x: auto` until about 1200px.

## 2. src/pages/privacy.astro:27 and 58-59, important. Privacy page still describes the deleted trailer

Line 27: "If you press play on the trailer, YouTube may store data in your browser." Lines 58-59: "When a trailer video is shown on the Dino page ... youtube-nocookie.com". This change deletes the trailer section, so both statements are now false. `privacy.astro` is not in the slice's Touches list.

Failure scenario: a parent reads the privacy policy on a children's app page, which says a YouTube trailer stores data in their browser, and no trailer exists. A wrong privacy statement.

File src/pages/privacy.astro, lines 22-32:

```
22: 
23:       <h2>The short version</h2>
24:       <ul>
25:         <li>Google Analytics runs only if you press "Accept analytics". If you press "Reject", or do not choose, nothing is sent to Google Analytics.</li>
26:         <li>No advertising scripts.</li>
27:         <li>If you press play on the trailer, YouTube may store data in your browser.</li>
28:         <li>No forms, accounts or sign-ups: we do not ask you for any personal information on this site.</li>
29:       </ul>
30: 
31:       <h2>Analytics and cookies</h2>
32:       <p>
```
File src/pages/privacy.astro, lines 54-62:

```
54:         servers, which means Google also receives your IP address. Nothing else on the page contacts a third party when it
55:         loads.
56:       </p>
57:       <p>
58:         When a trailer video is shown on the Dino page, it only loads after you press play, and then from YouTube's
59:         privacy-enhanced domain (youtube-nocookie.com).
60:       </p>
61: 
62:       <h2>Getting in touch</h2>
```

Fix: remove both statements (add privacy.astro to Touches or raise a separate slice and say so in the PR).

## 3. src/scripts/listen.ts:50-56, important. Button stays "playing" after an external pause

The old script had `audio.addEventListener('pause', () => settle('idle'))` (merge-base listen.ts line 75). The rewrite keeps only `ended`, `playing`, `error` and a hidden-tab check. A pause from a lock-screen or headset media key, a phone call or an OS audio interruption leaves `aria-pressed="true"` and the pause icon.

Failure scenario: a call interrupts the clip on a phone; the button still shows pause with `aria-pressed=true`. The next press runs the stop branch (rewind, settle(false)) instead of playing, so the visitor presses twice.

File src/scripts/listen.ts, lines 42-66:

```
42:     window.clearTimeout(loadingTimer);
43:     setPressed(parts, pressed);
44:   };
45:   const fail = () => {
46:     settle(false);
47:     showNote(parts, MESSAGE_FAILED);
48:     if (import.meta.env.DEV) console.debug('[dino] audio failed to play');
49:   };
50:   audio.addEventListener('ended', () => {
51:     audio.currentTime = 0;
52:     settle(false);
53:     if (import.meta.env.DEV) console.debug('[dino] audio ended, button reset');
54:   });
55:   audio.addEventListener('playing', () => settle(true));
56:   audio.addEventListener('error', fail);
57:   button.addEventListener('click', () => {
58:     if (button.getAttribute('aria-pressed') === 'true' || button.hasAttribute('aria-busy')) {
59:       rewind(audio);
60:       settle(false);
61:       return;
62:     }
63:     showNote(parts, '');
64:     if (audio.error) audio.load();
65:     button.setAttribute('aria-busy', 'true');
66:     loadingTimer = window.setTimeout(() => {
```

Fix: add `audio.addEventListener('pause', () => { if (!audio.ended) settle(false); })`.

## 4. src/styles/dino.css:128-134 (and 91-94, 155-172), important. Hero taller than the first phone screen

The slice says the hero "fits the first phone screen". At 390x844 the hero measures 890px and the phone screenshot ends at y=859, so the bottom of the device frame is cut off. Cause: `.hero__art` fixed 420px plus the 28px gap, a title of about 4 lines and the lead paragraph.

Failure scenario: on an iPhone 12 to 15 sized screen the first view cuts the screenshot mid-device, and with browser chrome far more is cut; the design's first-screen requirement is not met.

File src/styles/dino.css, lines 118-136:

```
118: 
119: .hero__lead {
120:   margin-top: 14px;
121:   color: #dcd6f5;
122: }
123: 
124: .hero .stores {
125:   margin-top: 24px;
126: }
127: 
128: .hero__art {
129:   position: relative;
130:   height: 420px;
131:   display: flex;
132:   justify-content: center;
133:   align-items: flex-start;
134: }
135: 
136: .hero__moon {
```
File src/styles/dino.css, lines 155-172:

```
155: .hero__cover {
156:   position: absolute;
157:   top: 56px;
158:   left: calc(50% - 172px);
159:   width: 130px;
160: }
161: 
162: .hero__cover img {
163:   border-radius: 6px 12px 12px 6px;
164:   transform: rotate(-9deg);
165:   box-shadow: 0 20px 40px -18px rgba(0, 0, 0, 0.7);
166: }
167: 
168: .hero__phone {
169:   position: relative;
170:   width: 224px;
171:   margin-top: 22px;
172: }
```

Fix: shrink the phone art on short phones (about 330px high with a 180px phone, or a vh-based size) until the hero is 844px or less.

## 5. CLAUDE.md:28, public/_headers:7, README.md:54, nit. Stale YouTube rules after the trailer removal

CLAUDE.md line 28 still says "YouTube loads only after a click". README line 54 says the CSP allows youtube-nocookie.com frames. `_headers` still has `frame-src https://www.youtube-nocookie.com` and `img-src ... https://i.ytimg.com`, which nothing uses now. The CSP stays wider than needed and the docs describe a removed feature.

File CLAUDE.md, lines 27-29:

```
27: - The only address on the site is the registered office, 128 City Road, London, EC1V 2NX. No other address.
28: - Google Analytics 4 only after the visitor presses "Accept analytics" (`src/scripts/analytics.ts`); before that, and after Reject, nothing goes to Google Analytics. Analytics count only real visitors on elinsoft.co.uk / www (`analytics-gate.ts`: never automated browsers, dev builds or other hosts). No ads, no other tracking. The only third-party request on load is Google Fonts; YouTube loads only after a click. E2E tests block Google's analytics hosts at the network layer.
29: - JSON-LD holds only facts from `links.ts`: never offers, prices, ratings or reviews.
```
File public/_headers, lines 6-8:

```
6:   Strict-Transport-Security: max-age=31536000; includeSubDomains
7:   Content-Security-Policy: default-src 'self'; script-src 'self' https://*.googletagmanager.com; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https://i.ytimg.com https://*.google-analytics.com https://*.googletagmanager.com; media-src 'self'; frame-src https://www.youtube-nocookie.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
8: 
```
File README.md, lines 53-55:

```
53: 
54: `public/_headers` ships the security headers (CSP, HSTS, `nosniff`, referrer policy, frame denial, permissions policy), a long immutable cache for the hashed files in `/_astro/*`, and a revalidating cache for HTML. The CSP allows only this site, Google Fonts (stylesheet and font files) and youtube-nocookie.com frames; if you add a new third-party host, add it there too.
55: 
```

Fix: drop the YouTube clause, the `frame-src` and `i.ytimg.com` entries and the README sentence (the slice Touches list allows `public/_headers` only if the CSP needs it; say so in the PR).

## 6. src/pages/dino.astro:170, nit. Gallery region markup

`<ul role="region" aria-labelledby="gal-h" tabindex="0">`: the role replaces the list role, so the `li` children have no list parent (invalid ARIA), and the region has the same name as the enclosing `<section aria-labelledby="gal-h">` (two identical landmarks). From 768px the `tabindex="0"` stop stays although nothing scrolls. The slice text asks for role="region", aria-labelledby and tabindex="0", so keep those but fix the structure.

Failure scenario: a screen reader user hears "On phone, tablet and Windows region" twice and the four screenshots are not announced as a list; a keyboard user on desktop tabs onto a focus ring that scrolls nothing.

File src/pages/dino.astro, lines 163-178:

```
163:     <!-- 4. Screenshots -->
164:     <section class="gallery sec" aria-labelledby="gal-h">
165:       <div class="wrap">
166:         <p class="eyebrow eyebrow--teal">Screenshots</p>
167:         <h2 class="h2" id="gal-h">On phone, tablet and Windows<span class="stop">.</span></h2>
168:         <p class="swipe-hint">Swipe to see more.</p>
169:       </div>
170:       <ul class="gal" role="region" aria-labelledby="gal-h" tabindex="0">
171:         {
172:           gallery.map((item) => (
173:             <li>
174:               <figure>
175:                 <DeviceShot
176:                   art={item.shot}
177:                   shape={item.wide ? 'wide' : 'phone'}
178:                   class:list={['lift', item.wide ? 'gal__wide' : 'gal__phone']}
```

Fix: wrap the `ul` in a `div role="region" tabindex="0"` with its own label ("Screenshots, scrollable"), keep `ul` as a list.

## 7. src/components/StoreButtons.astro:111-141, nit. Badge text under 16px and tight on narrow phones

`.stores--dino` is `flex-wrap: nowrap` with `white-space: nowrap` labels at 0.6875rem (11px) and 0.875rem (14px). The three buttons measure 110, 99 and 122px at a 375px content width, which only just fits. At 360px or less "Microsoft Store" pokes out of its box. The text is under the 16px minimum (the slice allows text buttons only until badge SVGs exist).

Failure scenario: on a 360px Android phone the label overflows or overlaps the neighbour.

File src/components/StoreButtons.astro, lines 108-141:

```
108:   }
109: 
110:   /* Dino's badges: three on one row at 390px, 48px tall on phones and 52px from 768px. */
111:   .stores--dino {
112:     flex-wrap: nowrap;
113:     gap: 6px;
114:   }
115: 
116:   .stores--dino li {
117:     flex: 1 1 auto;
118:     min-width: 0;
119:   }
120: 
121:   .stores--dino .store {
122:     display: flex;
123:     min-height: 48px;
124:     padding: 6px 8px;
125:     align-items: flex-start;
126:     border-radius: 10px;
127:     background: #000;
128:     color: #fff;
129:     border: 1px solid #a6a6a6;
130:   }
131: 
132:   .stores--dino .store__small {
133:     font-size: 0.6875rem;
134:     white-space: nowrap;
135:   }
136: 
137:   .stores--dino .store__name {
138:     font-size: 0.875rem;
139:     white-space: nowrap;
140:   }
141: 
```

Fix: allow wrapping or a smaller padding under about 380px; badge SVGs replace the text later (TODO(owner) is already there).

## 8. src/components/Footer.astro:10, 24 and src/pages/index.astro:90, nit. Shared components changed for every page

The Footer and `StoreButtons app="dino"` are shared. Footer "Support" now pre-fills `subject=Dino%20support` on the home page and /privacy too, and the logo links to elinsoft.co.uk from the home page itself. `index.astro:90` uses `StoreButtons app="dino"`, which now gets the black /dino badge styling, so the home page's look changes although the slice is about /dino.

Failure scenario: a visitor presses Support on the home page and the mail arrives titled "Dino support".

File src/components/Footer.astro, lines 8-28:

```
8:   <div class="container site-footer__inner">
9:     <div class="site-footer__brand">
10:       <a class="site-footer__logo" href="https://elinsoft.co.uk/" aria-label="Elinsoft home page">
11:         <Mark size={44} />
12:         <Wordmark class="site-footer__wordmark" />
13:       </a>
14:       <p>
15:         <a class="site-footer__mail" href={`mailto:${company.email}`}>{company.email}</a>
16:       </p>
17:     </div>
18:     <div class="site-footer__legal">
19:       <p>{company.name} &middot; Registered in {company.jurisdiction}</p>
20:       <p>Company number {company.number}</p>
21:       <p>Registered office: {company.registeredOffice}</p>
22:       <p class="site-footer__links">
23:         <a href="/privacy">Privacy</a>
24:         <a href={`mailto:${company.email}?subject=Dino%20support`}>Support</a>
25:         <button type="button" class="site-footer__link" data-cookie-settings>Cookie settings</button>
26:       </p>
27:     </div>
28:   </div>
```
File src/pages/index.astro, lines 88-92:

```
88:           <h2 id="teaser-title" class="teaser__title">Dino: Kids Books &amp; Stories</h2>
89:           <p class="teaser__sub">Bedtime Tales in Your Voice</p>
90:           <StoreButtons app="dino" tone="light" />
91:           <p class="teaser__action">
92:             <a class="btn btn--sun" href="/dino">See how Dino works &rarr;</a>
```

Fix: give Footer a `supportSubject` prop set only by /dino, and check the home page's store buttons against its design (or scope the dino badge styling to /dino).

## 9. src/pages/dino.astro:191-209 and 238, nit. "For parents" empty in production; aria-disabled on spans

With all `dinoParentFacts` null (today), a production build shows the heading "What to know before you download." and a privacy link with no facts. The slice file's "Not yet verified" does not list it as an owner TODO. The `paperbtn--off` and `store--off` "Coming soon" spans use `aria-disabled` on a plain span with no role, which screen readers ignore.

Failure scenario: the page goes live with a heading promising information and nothing below it.

File src/pages/dino.astro, lines 195-209:

```
195:         {
196:           facts.length > 0 && (
197:             <dl class="facts">
198:               {facts.map((fact) => (
199:                 <div class="fact">
200:                   <dt>{fact.label}</dt>
201:                   <dd>{fact.value ?? <span class="fill">[FILL IN]</span>}</dd>
202:                 </div>
203:               ))}
204:             </dl>
205:           )
206:         }
207:         <a class="textlink" href="/privacy">Read the privacy policy</a>
208:       </div>
209:     </section>
```
File src/pages/dino.astro, lines 227-240:

```
227:                     {book.asin ? (
228:                       <a
229:                         class="paperbtn lift"
230:                         href={amazonUrl(book.asin)}
231:                         data-asin={book.asin}
232:                         rel="noopener"
233:                         aria-label={`Buy ${book.title} on Amazon`}
234:                       >
235:                         Buy on Amazon
236:                       </a>
237:                     ) : (
238:                       <span class="paperbtn paperbtn--off" aria-disabled="true">Coming soon</span>
239:                     )}
240:                   </div>
```

Fix: list the section as an open owner TODO in the slice and PR; consider omitting the section or adding a plain sentence until facts exist. Drop `aria-disabled` from the spans (the text "Coming soon" already says it).

## 10. src/components/StoreButtons.astro:170-176 and src/styles/dino.css:744, low. Transitions animate box-shadow

Hard rule: "animating only transform and opacity". `.store` transitions `transform` and `box-shadow`, and `a.store:hover` changes `box-shadow`; `.lift` also lists `box-shadow` in its transition. The store hover shadow is a real animated non-transform property (a paint on every frame).

Failure scenario: a reviewer holding the page to the hard rule sees a box-shadow animation on store buttons.

File src/components/StoreButtons.astro, lines 168-188:

```
168:   }
169: 
170:   @media (prefers-reduced-motion: no-preference) {
171:     .store {
172:       transition: transform 0.18s ease, box-shadow 0.18s ease;
173:     }
174: 
175:     a.store:hover {
176:       transform: translateY(-2px);
177:       box-shadow: 0 10px 22px -12px rgba(20, 22, 27, 0.6);
178:     }
179:   }
180: 
181:   @media (prefers-reduced-motion: reduce) {
182:     .store,
183:     a.store:hover {
184:       transition: none;
185:       transform: none;
186:     }
187:   }
188: </style>
```
File src/styles/dino.css, lines 742-748:

```
742: 
743:   .lift {
744:     transition: transform 0.2s ease, box-shadow 0.2s ease;
745:   }
746: 
747:   .lift:hover {
748:     transform: translateY(-4px);
```

Fix: transition only `transform` (and `opacity`); drop the hover box-shadow change or use a pre-rendered shadow whose opacity changes.

## Left running by the fork

A `python -m http.server 4399` (PID 7128) serving `D:\elinsoft-site-worktrees\dscroll\dist` is still running; the fork's stop command was denied. It holds a handle on `dist`; stop it before removing the worktree.



Reviewed files:
Reviewed files:
public/_headers ef3ac18e1aa7ba0efbb5667c6ca595bd2ca0d278
public/story-boot.js deleted
src/assets/xmarks-back-cover.jpg deleted
src/assets/xmarks-page-1.jpg deleted
src/assets/xmarks-page-2.jpg deleted
src/assets/xmarks-page-3.jpg deleted
src/assets/xmarks-spread.jpg deleted
src/components/Cover.astro a8611654b07fd545161ddaf9f7fcd8c2b0c2f2c6
src/components/DeviceShot.astro 738987d30563a0efa045cb70cd3724f327d6e35a
src/components/Footer.astro d563c89c4e301650e620239091d697798c4f1860
src/components/StoreButtons.astro 629d924c3957289ebc2f5fe8be14ebaeea65182a
src/components/story/Book.astro deleted
src/components/story/Devices.astro deleted
src/components/story/Moon.astro deleted
src/components/story/RecordPhone.astro deleted
src/components/story/Waves.astro deleted
src/data/assets.ts fdfe5022292e92a87f530c1b9e1e17229e8742a8
src/data/links.ts 71d3d7ae9bc3ee07520d188a372937ddd76605a5
src/pages/dino.astro 1999c9c5b2753b41f294784f91ce2eb3ba0522e3
src/scripts/amazon-domain.ts 362a244174cabac33864505055fcb35e65243c53
src/scripts/dino-enhance.ts e52173617916e4915b8dc3e778fc4a2a62bc47ec
src/scripts/listen.ts aa6af7c420aa6acb65032629ea7930a89c004333
src/scripts/store-pick.ts 616ba640639c6e5255ab66e96e3bddce52ad7cee
src/scripts/story.ts deleted
src/scripts/trailer.ts deleted
src/styles/dino.css 5b7a22131a0d1f6f4092563cec27dd4dea3a7222
src/styles/story.css deleted
tests/amazon-domain.test.ts cac4d5865df38283df30c1fdb9587e4ce3292009
tests/store-pick.test.ts 8e9524abec203964f273a0b6c150c70a9b672a3b

## Outcome

1: Fixed
2: Fixed
3: Fixed
4: Fixed
5: Fixed
6: Fixed
7: Fixed
8: Fixed
9: Fixed
10: Fixed
Cookie banner link: Fixed
