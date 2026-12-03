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

/**
 * The region subtag of a language tag ("en-GB", "zh-Hant-TW"): the first two-letter subtag after the language. It stops
 * at an extension singleton ("-u-", "-x-"), whose later subtags are not regions ("de-u-ca-gregory" has none).
 */
function regionOf(parts: string[]): string | undefined {
  for (const part of parts.slice(1)) {
    if (part.length === 1) return undefined;
    if (/^[a-z]{2}$/i.test(part)) return part.toUpperCase();
  }
  return undefined;
}

/** The domain one tag maps to (its region, else its bare language), or undefined when it maps to nothing. */
function domainOfTag(parts: string[]): string | undefined {
  const region = regionOf(parts);
  const language = parts[0].toLowerCase();
  if (region && Object.prototype.hasOwnProperty.call(BY_REGION, region)) return BY_REGION[region];
  return Object.prototype.hasOwnProperty.call(BY_LANGUAGE, language) ? BY_LANGUAGE[language] : undefined;
}

/**
 * The Amazon domain suffix ("co.uk", "de", ...): the first tag decides (its region, else its bare language; an
 * unmapped region falls back to that tag's own language, e.g. de-CH gives de). Later tags count only while every earlier
 * tag maps to nothing, so ["de", "en-US"] gives de and ["en", "en-US", "de"] gives com. No tag maps: co.uk.
 */
export function amazonDomain(languages: readonly (string | null | undefined)[]): string {
  const tags = languages.filter((tag): tag is string => Boolean(tag)).map((tag) => tag.split('-'));
  for (const parts of tags) {
    const domain = domainOfTag(parts);
    if (domain) return domain;
  }
  return DEFAULT_AMAZON_DOMAIN;
}

/** The product page of an ASIN on one storefront. */
export function amazonUrl(asin: string, domain: string = DEFAULT_AMAZON_DOMAIN): string {
  return `https://www.amazon.${domain}/dp/${asin}`;
}
