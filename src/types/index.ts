/** Shared domain types. Content files implement these; UI components consume them. */

export type SiteImage = { src: string; alt: string };

export type ThemeTokens = {
  ink: string;
  muted: string;
  bg: string;
  surface: string;
  raised: string;
  metal: string;
  metalStrong: string;
  onMetal: string;
  featureMetal: string;
  feature: string;
  onFeature: string;
};

export type Address = { line1: string; line2?: string; locality: string; city: string; region: string; postalCode: string; country: string };

export type OpeningHours = { days: string; hours: string };

export type NavItem = { label: string; href: string };

/** Metals and purities a piece can be priced in. */
export type Purity = "gold24" | "gold22" | "gold18" | "gold14" | "silver999" | "silver925";

export type Range = { low: number; high: number };

export type RateSheet = {
  /** ISO date the range was compiled. */
  asOf: string;
  /** Rupees per gram, before GST and making charges. */
  perGram: Record<Purity, Range>;
  note: string;
};

export type OrnamentType =
  | "necklace"
  | "earrings"
  | "bangles"
  | "ring"
  | "mangalsutra"
  | "chain"
  | "pendant"
  | "anklet"
  | "bracelet"
  | "set"
  | "coin";

export type Collection = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  /** Alternate image for detail heroes. */
  cover: string;
};

export type Product = {
  slug: string;
  name: string;
  collection: string;
  type: OrnamentType;
  purity: Purity;
  /** Net metal weight in grams (sample). */
  weightGrams: number;
  /** Making charge as a percentage of metal value. */
  makingPercent: number;
  /** Value of stones, if any, in rupees (sample). */
  stones?: { label: string; value: Range };
  image: string;
  description: string;
  details: string[];
  isSample: true;
};

export type Offer = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  validTill: string;
  appliesTo: string;
  terms: string[];
  isSample: true;
};

export type CraftStep = { title: string; body: string; image: string };

export type TrustPoint = { title: string; body: string };

export type Testimonial = { quote: string; name: string; context: string; isSample: true };
