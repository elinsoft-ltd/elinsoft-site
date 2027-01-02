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
 * Amazon ASINs of the paperbacks (given by the owner, 2026-12-03). The page links to
 * https://www.amazon.co.uk/dp/ASIN and a small script swaps the domain for the visitor's region.
 * A `null` ASIN renders a muted "Coming soon" span instead of a link.
 */
export interface PaperbackAsins {
  loveFromSeagullIsland: string | null;
  xMarksTheTreasure: string | null;
  freddyAndTheSlipper: string | null;
  happyBirthdaySeagull: string | null;
}

export const paperbackAsins: PaperbackAsins = {
  loveFromSeagullIsland: 'B0HT8BVMC6',
  xMarksTheTreasure: 'B0HT8CR9GK',
  freddyAndTheSlipper: 'B0HTBXKHKV',
  // ISBN-13 979-8149984800 (given by the owner, 2026-12-12); ASIN read from its amazon.co.uk product page.
  happyBirthdaySeagull: 'B0HVK4DG5R',
};

/** The languages of the Dino app, its books and their audio. Every count on the site comes from this list. */
export const dinoLanguages = [
  'English',
  'Chinese',
  'Spanish',
  'Arabic',
  'French',
  'Portuguese',
  'Russian',
  'German',
  'Japanese',
  'Farsi',
  'Dutch',
  'Swedish',
  'Danish',
  'Finnish',
  'Norwegian',
  'Italian',
  'Polish',
  'Ukrainian',
  'Korean',
  'Turkish',
  'Romanian',
  'Hindi',
] as const;

/**
 * "For parents" facts on /dino, taken from the Dino store listings and privacy policy. A `null` means no true wording
 * yet: never guess a value and never write "no tracking". In dev a `null` shows a dashed "[FILL IN]" marker; in a
 * production build its row is left out.
 */
export interface DinoParentFacts {
  ageRange: string | null;
  languages: string | null;
  ads: string | null;
  inAppPurchases: string | null;
  dataSent: string | null;
}

export const dinoParentFacts: DinoParentFacts = {
  // Filled 2026-12-03 from the Dino store listings (ReadTheStupidText docs/store-listings/dino/*.md) and the Dino privacy
  // policy (site/dino/privacy.html there). No prices: they vary by store and region.
  ageRange: 'Ages 1 to 9',
  languages: `The app, the books and the audio come in ${dinoLanguages.length} languages: ${dinoLanguages.slice(0, -1).join(', ')} and ${dinoLanguages.at(-1)}.`,
  ads: 'None. No ads and no advertising companies.',
  inAppPurchases:
    'Free to download. Some stories are free, some are a one-off in-app purchase, and the others open only with the optional subscription, which opens every story. Purchases sit behind a grown-ups gate, except during the one-time store tour at the end of first setup.',
  dataSent:
    'No accounts, and no names, advertising IDs or device IDs. Anonymous usage counts (and crash reports on Android, iPhone and Windows) go to Elinsoft’s own server, with a random number that is new each time the app starts; the server passes the counts to two processing services (Cloudflare and Ninjalog). A grown-up can switch these off in Settings. On Android and iPhone a grown-up can also send a problem report with the app’s technical log. The server’s short request log can include the IP address. Family recordings are never sent; they leave the app only in a backup a grown-up makes, or, on iPhone, in the phone’s own iCloud or computer backup.',
};

/** Google Analytics 4 measurement ID (property "elinsoft.co.uk"). Loaded only after the visitor accepts analytics. */
export const gaMeasurementId = 'G-RC7G1W7KSS';

/** Company facts (checked against the owner's "Company Facts" doc). No other address may appear on the site. */
export const company = {
  name: 'ELINSOFT LTD',
  number: '17597904',
  jurisdiction: 'England and Wales',
  registeredOffice: '128 City Road, London, EC1V 2NX',
  email: 'info@elinsoft.co.uk',
} as const;
