import { rateSheet } from "@/config/rates";
import type { RateSheet } from "@/types";

/**
 * Anything that can supply today's rates: the hand-maintained sheet in config, a
 * bullion API, or the store's own admin panel. Pages depend only on this interface.
 */
export interface RatesProvider {
  getRates(): Promise<RateSheet>;
}

/** Reads the indicative range from src/config/rates.ts. */
export const staticRatesProvider: RatesProvider = {
  async getRates() {
    return rateSheet;
  },
};

/** The provider the site uses. Swap this one line to go live. */
export const ratesProvider: RatesProvider = staticRatesProvider;
