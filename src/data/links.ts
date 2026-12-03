/**
 * Every value the owner still has to supply lives here, and only here.
 * `null` means "not set yet": the UI shows a clearly disabled "coming soon"
 * state for it. Never put a guessed URL, rating or number in this file.
 */

export type Url = string | null;

export interface DinoStores {
  appStore: Url;
  googlePlay: Url;
  microsoftStore: Url;
}

export interface RtstStores {
  microsoftStore: Url;
  googlePlay: Url;
}

// Store links read from the ReadTheStupidText repo (site/dino/index.html, site/index.html) and each checked to return HTTP 200 on 2026-11-26.
export const dinoStores: DinoStores = {
  appStore: 'https://apps.apple.com/app/id6825053435',
  googlePlay: 'https://play.google.com/store/apps/details?id=uk.sirous.dinoreader',
  microsoftStore: 'https://apps.microsoft.com/detail/9N9VHRLCZXN5',
};

export const rtstStores: RtstStores = {
  microsoftStore: 'https://apps.microsoft.com/detail/9NGT1BN1H92V',
  googlePlay: 'https://play.google.com/store/apps/details?id=uk.sirous.readthestupidtext',
};

/**
 * Amazon ASINs of the three paperbacks (given by the owner, 2026-12-03). The page links to
 * https://www.amazon.co.uk/dp/ASIN and a small script swaps the domain for the visitor's region.
 * A `null` ASIN renders a muted "Coming soon" span instead of a link.
 */
export interface PaperbackAsins {
  loveFromSeagullIsland: string | null;
  xMarksTheTreasure: string | null;
  freddyAndTheSlipper: string | null;
}

export const paperbackAsins: PaperbackAsins = {
  loveFromSeagullIsland: 'B0HT8BVMC6',
  xMarksTheTreasure: 'B0HT8CR9GK',
  freddyAndTheSlipper: 'B0HTBXKHKV',
};

/**
 * "For parents" facts on /dino. Each is `null` until the owner supplies the true wording; never guess a value and never
 * write "no tracking". In dev a `null` shows a dashed "[FILL IN]" marker; in a production build its row is left out.
 */
export interface DinoParentFacts {
  ageRange: string | null;
  ads: string | null;
  inAppPurchases: string | null;
  dataSent: string | null;
}

export const dinoParentFacts: DinoParentFacts = {
  // TODO(owner): the age range Dino is made for, as it is on the store listings (for example "Ages 3 to 7").
  ageRange: null,
  // TODO(owner): whether the app shows ads, in one plain sentence that matches the store listings.
  ads: null,
  // TODO(owner): whether the app has in-app purchases, in one plain sentence that matches the store listings.
  inAppPurchases: null,
  // TODO(owner): what data the app sends off the device, taken from the privacy policy and the store data-safety answers.
  dataSent: null,
};

/** Google Analytics 4 measurement ID (property "elinsoft.co.uk"). Loaded only after the visitor accepts analytics. */
export const gaMeasurementId = 'G-RC7G1W7KSS';

/** Company facts (checked against the owner's "Company Facts" doc). No other address may appear on the site. */
export const company = {
  name: 'ELINSOFT LTD',
  number: '17597904',
  jurisdiction: 'England and Wales',
  registeredOffice: '128 City Road, London, EC1V 2NX',
  email: 'elinsoftuk@gmail.com',
} as const;
