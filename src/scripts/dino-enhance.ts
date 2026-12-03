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

upgradeGetBar();
upgradePaperbacks();
