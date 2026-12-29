import type { RateSheet } from "@/types";

/**
 * Indicative metal rates, as a range, per gram, before 3% GST and making charges.
 *
 * Compiled by hand from public Delhi rate listings on 28 December 2026, which differed
 * by up to 10% from each other. This is not a live feed: update it daily, or plug a
 * real source into src/features/rates/provider.ts.
 */
export const rateSheet: RateSheet = {
  asOf: "2026-12-28",
  perGram: {
    gold24: { low: 12_600, high: 12_850 },
    gold22: { low: 11_550, high: 11_820 },
    gold18: { low: 9_450, high: 9_640 },
    gold14: { low: 7_370, high: 7_520 },
    silver999: { low: 148, high: 165 },
    silver925: { low: 137, high: 153 },
  },
  note: "Indicative range only, not a quote. Rates move through the day; the price on your bill uses that day's rate at the counter.",
};
