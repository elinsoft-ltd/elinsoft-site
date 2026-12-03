// Picks the visitor's Amazon storefront from navigator.languages. Pure, so tests/amazon-domain.test.ts can run it.
// amazon.ie is a real storefront (launched 18 March 2025), so region IE maps to "ie".

export const DEFAULT_AMAZON_DOMAIN = 'co.uk';

const BY_REGION: Record<string, string> = {
  US: 'com',
  GB: 'co.uk',
  IE: 'ie',
  DE: 'de',
  AT: 'de',
  FR: 'fr',
  ES: 'es',
  IT: 'it',
  NL: 'nl',
  PL: 'pl',
  SE: 'se',
  BE: 'com.be',
  JP: 'co.jp',
  CA: 'ca',
  AU: 'com.au',
};

const BY_LANGUAGE: Record<string, string> = {
  de: 'de',
  fr: 'fr',
  es: 'es',
  it: 'it',
  nl: 'nl',
  pl: 'pl',
  sv: 'se',
  ja: 'co.jp',
};

/** The region subtag of a language tag ("en-GB", "zh-Hant-TW"): the first two-letter subtag after the language. */
function regionOf(parts: string[]): string | undefined {
  return parts.slice(1).find((part) => /^[a-z]{2}$/i.test(part))?.toUpperCase();
}

/**
 * The Amazon domain suffix ("co.uk", "de", ...): the first tag that has a region decides (an unmapped region falls
 * back to that tag's own language, e.g. de-CH gives de, then co.uk). With no region on any tag, only the first tag's bare language counts, so ["en", "de"] stays on co.uk.
 */
export function amazonDomain(languages: readonly (string | null | undefined)[]): string {
  const tags = languages.filter((tag): tag is string => Boolean(tag)).map((tag) => tag.split('-'));
  for (const parts of tags) {
    const region = regionOf(parts);
    if (region) return BY_REGION[region] ?? BY_LANGUAGE[parts[0].toLowerCase()] ?? DEFAULT_AMAZON_DOMAIN;
  }
  const first = tags[0];
  return (first && BY_LANGUAGE[first[0].toLowerCase()]) || DEFAULT_AMAZON_DOMAIN;
}

/** The product page of an ASIN on one storefront. */
export function amazonUrl(asin: string, domain: string = DEFAULT_AMAZON_DOMAIN): string {
  return `https://www.amazon.${domain}/dp/${asin}`;
}
