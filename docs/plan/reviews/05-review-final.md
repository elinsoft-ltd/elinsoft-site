Verdict: 7 findings (2 important, 5 nit). Reviewed worktree: D:\elinsoft-site-worktrees\dscroll

Medium pass over origin/main...HEAD, focus on changes since e25bbb8. The build succeeds and 43 tests pass. dist/dino.html and dist/dino/privacy.html have no inline style, style= or onclick, and their only script is the ld+json block. The Footer/Layout/dino.astro/story.css merge with PR #9 is consistent. The store--off markup, eager prop and null URL "Coming soon" are correct.

1. src/data/links.ts:69, important. dataSent says "Family recordings never leave the device" and "No names, device IDs or advertising IDs".
The policy says a grown-up can save a backup and that iCloud/computer backup may include recordings. It also describes the IP address in Cloudflare's request log, a per-start session number, and Report a problem logs that do not follow the counts switch. A parent reading "For parents" is told the app is more private than the policy says.
Fix: reword to match /dino/privacy (recordings stay on the device unless a grown-up saves a backup or the phone's backup includes them; mention the session number and request log; only crash reports and counts follow the Settings switch).
Excerpt:
```
66:   inAppPurchases:
67:     'Free to download. ...',
68:   dataSent:
69:     'No accounts. Anonymous usage counts (...) ... No names, device IDs or advertising IDs. Family recordings never leave the device.',
70: };
```

2. src/pages/dino/privacy.astro:10, important. The meta description says the app "sends only anonymous counts and crash reports".
The body also covers Report a problem logs, purchase proof sent to the server, Sonos and Alexa data, and the IP request log. Search snippets and link previews overstate the policy.
Fix: for example "no accounts or ads; anonymous counts, crash reports and optional problem reports".
Excerpt:
```
8: <Layout
9:   title="Privacy Policy | Dino: Kids Books & Stories | Elinsoft"
10:   description="Privacy policy for Dino: Kids Books & Stories, a children’s story app with no accounts or ads. It sends only anonymous counts and crash reports."
11:   path="/dino/privacy"
```

3. src/scripts/dino-enhance.ts:29-35, nit. syncGalleryFocus removes role and tabindex when the gallery does not scroll, but the static markup keeps aria-label="Screenshots, scrollable".
An aria-label on a div with no role is invalid ARIA, and the label is false when nothing scrolls.
Fix: remove and restore aria-label together with role.
Excerpt:
```
28: function syncGalleryFocus(box: HTMLElement): void {
29:   const scrolls = box.scrollWidth > box.clientWidth;
30:   if (scrolls) {
31:     box.tabIndex = 0;
32:     box.setAttribute('role', 'region');
33:   } else {
34:     box.removeAttribute('tabindex');
35:     box.removeAttribute('role');
```

4. src/scripts/dino-enhance.ts:44, nit. The ResizeObserver watches only the .gal-scroll box, not the content width.
The first sync runs at module load, before fonts or images settle. It can wrongly decide there is no overflow, which leaves a phone gallery with no tab stop.
Fix: also observe ul.gal, or re-sync on window load.
Excerpt:
```
40: function upgradeGallery(): void {
41:   const box = document.querySelector<HTMLElement>('.gal-scroll');
42:   if (!box) return;
43:   syncGalleryFocus(box);
44:   if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => syncGalleryFocus(box)).observe(box);
45:   else window.addEventListener('resize', () => syncGalleryFocus(box));
```

5. src/scripts/amazon-domain.ts:59-63, nit. Under the first-tag rule, ['en','fr'] now gives amazon.fr, not co.uk.
The new rule lets later tags win when an earlier one maps to nothing, and the tests were rewritten to match it. Confirm this is intended. Separately, BY_LANGUAGE[parts[0].toLowerCase()] reads inherited properties, so a tag like "constructor" returns a function. Use Object.hasOwn.
Excerpt:
```
58: export function amazonDomain(languages: readonly (string | null | undefined)[]): string {
59:   const tags = languages.filter((tag): tag is string => Boolean(tag)).map((tag) => tag.split('-'));
60:   for (const parts of tags) {
61:     const domain = domainOfTag(parts);
62:     if (domain) return domain;
63:   }
```

6. src/components/StoreButtons.astro:100-103, nit. The Google Play PNG's transparent padding is part of the link box, so badge spacing and hit area are uneven.
The clear-space comment ignores the padding, and the horizontal padding is unmeasured. The link area extends about 12px above and below the artwork.
Fix: crop the PNG, or use negative margins.
Excerpt:
```
100:   /* The Google PNG is 646 x 250 with a visible badge 168px tall inside it (41px of padding above and below), so it is
103:     height: calc(var(--badge-h) * 250 / 168);
```

7. src/pages/dino/privacy.astro:220-222, nit. The policy text was pasted from ReadTheStupidText and names that project's server.
Its only contact is a public GitHub issue on ashkansirous/ReadTheStupidText. A children's app policy on elinsoft.co.uk should give the Elinsoft support email, not an unrelated project.
Excerpt:
```
216:       <h2>Changes to this policy</h2>
217:       <p>If this policy changes, the updated version will be published at this same URL with a new
218:       effective date.</p>
219: 
220:       <h2>Contact</h2>
221:       <p>Questions about this policy can be raised by opening an issue at
222:       <a href="https://github.com/ashkansirous/ReadTheStupidText/issues">the GitHub repository</a>.</p>
```

Reviewed files:
public/_headers f1527cfd4d32685b77eb3c711869cad7b28a67b2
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
src/components/Footer.astro cf4c24f1373cc0da312647b3cbaff94f4af6bac9
src/components/StoreButtons.astro 5ea09fe76ef5b49f97ee19f93583c7f2338a1bde
src/components/story/Book.astro deleted
src/components/story/Devices.astro deleted
src/components/story/Moon.astro deleted
src/components/story/RecordPhone.astro deleted
src/components/story/Waves.astro deleted
src/data/assets.ts fdfe5022292e92a87f530c1b9e1e17229e8742a8
src/data/links.ts 47d8740970f4e8e309300b23608a4e9c6bf22524
src/pages/dino.astro 19a7fa17f5a67fe360c88c0153b5e8b2990de244
src/pages/privacy.astro 81019217de033b95cfcbc130ee66028de2dd6e3a
src/scripts/amazon-domain.ts 90f698775fa77a23aef5da6e7ee0cf39b4fc0c7e
src/scripts/dino-enhance.ts f74bdb17bca09eb62d025f423b560e82e07c4c45
src/scripts/listen.ts 456495500d677e4ea8c9c40fdbfa873988739623
src/scripts/store-pick.ts 616ba640639c6e5255ab66e96e3bddce52ad7cee
src/scripts/story.ts deleted
src/scripts/trailer.ts deleted
src/styles/dino.css 5106162b526a36f422ed601fda34238893d8a0af
src/styles/global.css 7549cfe56ae2509f28febb2ef903e352e457be14
tests/amazon-domain.test.ts ff5805939add8f56f2e2d88069dd6d0cbad40f24
tests/store-pick.test.ts 8e9524abec203964f273a0b6c150c70a9b672a3b
