// /dino progressive enhancement. The page works without this script: the bar points at #get and the paperback links
// use amazon.co.uk. Here the bar gets the visitor's store (by user agent) and the paperbacks their Amazon storefront.
import { amazonDomain, amazonUrl } from './amazon-domain';
import { pickStoreUrl } from './store-pick';

function upgradeGetBar(): void {
  const link = document.querySelector<HTMLAnchorElement>('[data-get-link]');
  if (!link) return;
  const { appStore = null, googlePlay = null, microsoftStore = null } = link.dataset;
  const url = pickStoreUrl(navigator.userAgent, navigator.maxTouchPoints, { appStore, googlePlay, microsoftStore });
  if (!url) return;
  link.href = url;
  link.rel = 'noopener';
  if (import.meta.env.DEV) console.debug('[dino] get bar store link set from the user agent');
}

function upgradePaperbacks(): void {
  const domain = amazonDomain(navigator.languages?.length ? navigator.languages : [navigator.language]);
  document.querySelectorAll<HTMLAnchorElement>('[data-asin]').forEach((link) => {
    const asin = link.dataset.asin;
    if (asin) link.href = amazonUrl(asin, domain);
  });
  if (import.meta.env.DEV) console.debug(`[dino] paperbacks use amazon.${domain}`);
}

// The gallery is a keyboard-scrollable region only while it actually scrolls (phones). From 768px, and with reduced
// motion, it is a plain list, so it must not be an empty tab stop. With JavaScript off it stays focusable.
const GALLERY_LABEL = 'Screenshots, scrollable';

function syncGalleryFocus(box: HTMLElement): void {
  const scrolls = box.scrollWidth > box.clientWidth;
  if (scrolls) {
    box.tabIndex = 0;
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', GALLERY_LABEL);
  } else {
    box.removeAttribute('tabindex');
    box.removeAttribute('role');
    box.removeAttribute('aria-label');
  }
  if (import.meta.env.DEV) console.debug(`[dino] gallery ${scrolls ? 'scrolls: focusable region' : 'does not scroll: not a tab stop'}`);
}

function upgradeGallery(): void {
  const box = document.querySelector<HTMLElement>('.gal-scroll');
  if (!box) return;
  syncGalleryFocus(box);
  if (typeof ResizeObserver !== 'undefined') {
    const observer = new ResizeObserver(() => syncGalleryFocus(box));
    observer.observe(box);
    const list = box.querySelector('ul');
    if (list) observer.observe(list);
  } else window.addEventListener('resize', () => syncGalleryFocus(box));
  window.addEventListener('load', () => syncGalleryFocus(box));
}

upgradeGetBar();
upgradePaperbacks();
upgradeGallery();
