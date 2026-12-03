2 nits, no bugs in either fix. Reviewed worktree: D:\elinsoft-site-worktrees\dscroll

Level medium, check pass over the two uncommitted fixes (links.ts:69, amazon-domain.ts:51-52). Fork ran and finished. Only those two changes reviewed.

Fix #4 (amazon-domain.ts:51-52): correct. hasOwnProperty.call blocks inherited keys such as constructor or __proto__; an unmapped region still falls through to the tag's language; no mapping returns undefined so amazonDomain moves on or defaults to co.uk.

Fix #3 (links.ts:69): claims match privacy.astro 56-66 (random per-start number, Cloudflare and Ninjalog, IP in request log, recordings only via a grown-up's backup or the iPhone's own iCloud/computer backup, Settings switch). Two nits:

1. src/data/links.ts:69, nit. "A grown-up can also send a problem report with the app's technical log" has no platform limit, but privacy.astro:135 says Windows sends no crash reports (no Report a problem page), and the policy covers a Windows build. A Windows parent is told a feature exists that their app lacks. Fix: "on Android and iPhone", as the crash-report clause already does.
```
64:   ageRange: 'Ages 3 to 9',
65:   ads: 'None. No ads and no advertising companies.',
66:   inAppPurchases:
67:     'Free to download. ...
68:   dataSent:
69:     'No accounts, and no names, advertising IDs or device IDs. Anonymous usage counts (and crash reports on Android and iPhone) go to Elinsoft's own server, ... A grown-up can also send a problem report with the app's technical log. ...'
70: };
```
(Line 69 is one long string; shown trimmed.)

2. src/data/links.ts:69, nit. The text omits that for a purchase, restore or subscription download the app sends the store's purchase proof (receipt or token) to Elinsoft's server in a request header; the server forwards it to the store and does not save it (privacy.astro:76-77). The text opens "No accounts, and no names..." and lists only counts, crash reports and problem reports, so it reads as complete. Fix: add a short clause, e.g. "When a grown-up buys or restores a book, the store's purchase proof goes to Elinsoft's server to be checked and is not saved".
```
68:   dataSent:
69:     'No accounts, and no names, advertising IDs or device IDs. ... Family recordings are never sent; ...'
70: };
```

Probe: none run (read-only review).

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
src/data/links.ts 64d49ffdf9d38f610af0f61618292b15cd5580d1
src/pages/dino.astro 19a7fa17f5a67fe360c88c0153b5e8b2990de244
src/pages/dino/privacy.astro c2c11f6c1f0d0264aa8d3d891956ee32738493f1
src/pages/privacy.astro 81019217de033b95cfcbc130ee66028de2dd6e3a
src/scripts/amazon-domain.ts 3f00a907584efd262bb6f9599dc9d9c57568857f
src/scripts/dino-enhance.ts 2d196ed50ac1e4953f159b9a9ce73e3e38e5e6f6
src/scripts/listen.ts 456495500d677e4ea8c9c40fdbfa873988739623
src/scripts/store-pick.ts 616ba640639c6e5255ab66e96e3bddce52ad7cee
src/scripts/story.ts deleted
src/scripts/trailer.ts deleted
src/styles/dino.css 5106162b526a36f422ed601fda34238893d8a0af
src/styles/global.css 7549cfe56ae2509f28febb2ef903e352e457be14
tests/amazon-domain.test.ts 31ad7e9151ca20e6773e057c64d5dad25530c54f
tests/store-pick.test.ts 8e9524abec203964f273a0b6c150c70a9b672a3b
