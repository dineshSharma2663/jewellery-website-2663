import type { Collection } from "@/types";

/** Sample collections. Images are keys of src/content/images.ts. */
export const collections: Collection[] = [
  {
    slug: "bridal",
    title: "Bridal",
    tagline: "For the day, and the decades after",
    description: "Layered haars, chokers, maang tikkas and bangles, designed as a set with you and finished in our own workshop.",
    image: "bridalRed",
    cover: "bridalGold",
  },
  {
    slug: "polki-kundan",
    title: "Polki and kundan",
    tagline: "Uncut diamonds, set the old way",
    description: "Hand-set polki and kundan in 22 karat gold, with meenakari on the reverse so every piece is beautiful from both sides.",
    image: "polkiSetWhite",
    cover: "polkiSetLong",
  },
  {
    slug: "everyday-gold",
    title: "Everyday gold",
    tagline: "Light enough for Monday",
    description: "Chains, studs, slim bangles and pendants in 22 and 18 karat gold that work with office wear as well as a sari.",
    image: "chainsWhite",
    cover: "pendantLong",
  },
  {
    slug: "diamonds",
    title: "Diamonds",
    tagline: "Certified stones, honest settings",
    description: "Solitaires, studs and necklaces in 18 karat gold, with an independent certificate for every major stone.",
    image: "diamondNecklace",
    cover: "diamondMannequin",
  },
  {
    slug: "silver",
    title: "Silver",
    tagline: "Payal, jhumkas and gifting",
    description: "Sterling silver anklets, oxidised jhumkas, coins and pooja articles, hallmarked 925 and 999.",
    image: "jhumkaRow",
    cover: "anklets",
  },
  {
    slug: "men",
    title: "For men",
    tagline: "Kadas, chains and signets",
    description: "Solid kadas, rope and curb chains, and signet rings, made heavier and finished plainer.",
    image: "mensChain",
    cover: "chainCurb",
  },
];

/** A pseudo-collection used for "all jewellery" and browsing by ornament type. */
export const allJewellery: Collection = {
  slug: "all",
  title: "All jewellery",
  tagline: "Every piece, every ornament",
  description: "Browse the whole catalogue by ornament, metal or purity.",
  image: "counter",
  cover: "layeredSet",
};
