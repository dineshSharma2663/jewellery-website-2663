import type { Purity } from "@/types";

type PurityInfo = {
  label: string;
  metal: "gold" | "silver";
  /** Fineness in parts per thousand, as stamped in the hallmark. */
  fineness: number;
  hallmark: string;
  usedFor: string;
};

/** What each purity means. Hallmark marks follow BIS grades (for example 22K916). */
export const purities: Record<Purity, PurityInfo> = {
  gold24: { label: "24 karat gold", metal: "gold", fineness: 999, hallmark: "24K999", usedFor: "Coins and bars. Too soft for most jewellery." },
  gold22: { label: "22 karat gold", metal: "gold", fineness: 916, hallmark: "22K916", usedFor: "Traditional and bridal jewellery, bangles, chains." },
  gold18: { label: "18 karat gold", metal: "gold", fineness: 750, hallmark: "18K750", usedFor: "Diamond and gemstone settings, everyday pieces." },
  gold14: { label: "14 karat gold", metal: "gold", fineness: 585, hallmark: "14K585", usedFor: "Lightweight daily wear that resists scratches." },
  silver999: { label: "Fine silver", metal: "silver", fineness: 999, hallmark: "999", usedFor: "Coins, bars and pooja articles." },
  silver925: { label: "Sterling silver", metal: "silver", fineness: 925, hallmark: "925", usedFor: "Silver jewellery, anklets and gifting." },
};

export const purityOrder: Purity[] = ["gold24", "gold22", "gold18", "gold14", "silver999", "silver925"];
