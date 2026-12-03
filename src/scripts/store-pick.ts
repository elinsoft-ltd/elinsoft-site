// Picks the visitor's store from the user agent for the phone "Get Dino" bar. Pure, so tests/store-pick.test.ts can run it.

export type StoreKey = 'appStore' | 'googlePlay' | 'microsoftStore';

/** iPhone, iPad and iPod, and iPadOS, which reports itself as a Mac with a touch screen. */
export function platformStore(userAgent: string, maxTouchPoints: number): StoreKey | null {
  const isIos = /iPhone|iPad|iPod/i.test(userAgent) || (/Macintosh/i.test(userAgent) && maxTouchPoints > 1);
  if (isIos) return 'appStore';
  if (/Android/i.test(userAgent)) return 'googlePlay';
  if (/Windows/i.test(userAgent)) return 'microsoftStore';
  return null;
}

/** The store link for this visitor, or null when the platform has no store or that store's URL is not set. */
export function pickStoreUrl(
  userAgent: string,
  maxTouchPoints: number,
  urls: Record<StoreKey, string | null>,
): string | null {
  const key = platformStore(userAgent, maxTouchPoints);
  return key ? urls[key] : null;
}
