Verdict: fixes for #1-#5 hold; no blocker. 5 findings (1 important, 4 nit). Reviewed worktree: D:\elinsoft-site-worktrees\dscroll

Level medium, check pass over the uncommitted fixes against `git merge-base origin/main HEAD` (working tree plus untracked). The fork read the five fixed files and the policy; build and tests not run. I also checked dataSent against src/pages/dino/privacy.astro myself: every claim in the new text is in the policy (no names/ad IDs/device IDs; random per-start session number, lines 107-110; Cloudflare and Ninjalog, line 112; Settings switch, line 114; problem report with technical log, lines 120-134; request log may include IP, lines 186-192; recordings never sent, line 46; backup file, line 63). The one exception is the iCloud/computer backup wording (finding 3). Fixes for #3 (Object.hasOwn logic, test) and the aria-label sync in dino-enhance.ts are correct. No new waits, build-tool edits, analytics or platform-parity issues in the fix delta.

1. src/data/links.ts:69, important. dataSent still omits Sonos/Alexa identifier and subscription-proof storage the policy discloses.
```
64:   ageRange: 'Ages 3 to 9',
65:   ads: 'None. No ads and no advertising companies.',
66:   inAppPurchases:
67:     'Free to download. Some stories are free; others are a one-off in-app purchase, or come with an optional subscription. Purchases sit behind a grown-ups gate.',
68:   dataSent:
69:     'No accounts, and no names, advertising IDs or device IDs. Anonymous usage counts (and crash reports ... [line cut]
70: };
```
Failure: a parent reads "What data the app sends", sees nothing about the Alexa skill-user identifier or the stored subscription proof key (policy lines 145-183), and concludes the server holds only counts and logs. Fix: add a clause for the optional Sonos/Alexa links and the subscription check, or point to /dino/privacy.

2. src/pages/dino/privacy.astro:10, nit. Meta description "It sends anonymous counts, crash reports and problem reports..." reads as a complete list.
```
6: ---
7: 
8: <Layout
9:   title="Privacy Policy | Dino: Kids Books & Stories | Elinsoft"
10:   description="Privacy policy for Dino: Kids Books & Stories, a children’s story app with no accounts or ads. It sends anonymous counts, crash reports and problem reports a grown-up chooses to send."
11:   path="/dino/privacy"
12:   bodyClass="page-dino"
13:   thirdParty={false}
14:   ogImage="/og-dino.png"
```
Failure: a search snippet understates what the page discloses (IP request log, subscription proof, Sonos/Alexa). Fix: drop the "it sends" list or add "and the optional features described below".

3. src/data/links.ts:69, nit. Recordings sentence applies the "phone's own iCloud or computer backup" caveat to every phone; policy line 60 says Android turns system backup off and only iPhone backup may include recordings.
```
68:   dataSent:
69:     '... Family recordings are never sent; they leave the app only in a backup a grown-up makes, or in the phone’s own iCloud or computer backup.' [line cut; full text at links.ts:69]
70: };
```
Failure: an Android parent is told recordings may go into the phone's iCloud or computer backup, which the policy says does not happen on Android. Fix: say the iCloud/computer backup caveat is for iPhone.

4. src/scripts/amazon-domain.ts:51-52, nit. Object.hasOwn is new (Safari 15.4+, Chrome 93+); the Astro/esbuild bundle does not polyfill it.
```
47: /** The domain one tag maps to (its region, else its bare language), or undefined when it maps to nothing. */
48: function domainOfTag(parts: string[]): string | undefined {
49:   const region = regionOf(parts);
50:   const language = parts[0].toLowerCase();
51:   if (region && Object.hasOwn(BY_REGION, region)) return BY_REGION[region];
52:   return Object.hasOwn(BY_LANGUAGE, language) ? BY_LANGUAGE[language] : undefined;
53: }
```
Failure: on iOS 15.0-15.3 domainOfTag throws a TypeError; upgradePaperbacks aborts and, as the three upgrades run in sequence, upgradeGallery never runs. Fix: Object.prototype.hasOwnProperty.call, or Object.create(null) tables.

5. src/scripts/dino-enhance.ts:48-54, nit. The ResizeObserver-less fallback only listens for 'resize' and 'load'; a layout change after load is missed. (The 'load' listener is registered in both branches; only a script evaluated after load would miss it, which does not happen for a normal module script.)
```
44: function upgradeGallery(): void {
45:   const box = document.querySelector<HTMLElement>('.gal-scroll');
46:   if (!box) return;
47:   syncGalleryFocus(box);
48:   if (typeof ResizeObserver !== 'undefined') {
49:     const observer = new ResizeObserver(() => syncGalleryFocus(box));
50:     observer.observe(box);
51:     const list = box.querySelector('ul');
52:     if (list) observer.observe(list);
53:   } else window.addEventListener('resize', () => syncGalleryFocus(box));
54:   window.addEventListener('load', () => syncGalleryFocus(box));
55: }
```
Failure: very old browser without ResizeObserver, content widens after the load event (late font), tabindex is not restored. Very narrow; optional. Fix: also sync when document.readyState is already 'complete'.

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
src/data/links.ts 558c9b009f5622c8413ec8a016bda917cf8d0f0f
src/pages/dino.astro 19a7fa17f5a67fe360c88c0153b5e8b2990de244
src/pages/dino/privacy.astro c2c11f6c1f0d0264aa8d3d891956ee32738493f1
src/pages/privacy.astro 81019217de033b95cfcbc130ee66028de2dd6e3a
src/scripts/amazon-domain.ts 3d7f2b2b54f8411bcbb151399db61a93915394e4
src/scripts/dino-enhance.ts 2d196ed50ac1e4953f159b9a9ce73e3e38e5e6f6
src/scripts/listen.ts 456495500d677e4ea8c9c40fdbfa873988739623
src/scripts/store-pick.ts 616ba640639c6e5255ab66e96e3bddce52ad7cee
src/scripts/story.ts deleted
src/scripts/trailer.ts deleted
src/styles/dino.css 5106162b526a36f422ed601fda34238893d8a0af
src/styles/global.css 7549cfe56ae2509f28febb2ef903e352e457be14
tests/amazon-domain.test.ts 31ad7e9151ca20e6773e057c64d5dad25530c54f
tests/store-pick.test.ts 8e9524abec203964f273a0b6c150c70a9b672a3b
