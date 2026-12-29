import type { OrnamentType } from "@/types";

/** Ornament types, in the order a customer shopping in India usually thinks of them. */
export const ornaments: Array<{ type: OrnamentType; label: string; plural: string; image: string }> = [
  { type: "necklace", label: "Necklace", plural: "Necklaces", image: "templeNecklace" },
  { type: "earrings", label: "Earrings", plural: "Earrings and jhumkas", image: "emeraldEarrings" },
  { type: "bangles", label: "Bangles", plural: "Bangles and kadas", image: "banglesStack" },
  { type: "ring", label: "Ring", plural: "Rings", image: "studdedRings" },
  { type: "set", label: "Set", plural: "Bridal and polki sets", image: "polkiSetLong" },
  { type: "mangalsutra", label: "Mangalsutra", plural: "Mangalsutras", image: "mangalsutra" },
  { type: "chain", label: "Chain", plural: "Chains", image: "chainRope" },
  { type: "pendant", label: "Pendant", plural: "Pendants", image: "pendantDrop" },
  { type: "bracelet", label: "Bracelet", plural: "Bracelets", image: "braceletWrist" },
  { type: "anklet", label: "Anklet", plural: "Payal and anklets", image: "payalHenna" },
  { type: "coin", label: "Coin", plural: "Coins and bars", image: "goldBarsCoins" },
];

export const ornamentLabel = (type: OrnamentType) => ornaments.find((o) => o.type === type)?.label ?? type;
