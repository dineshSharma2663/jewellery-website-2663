import type { Purity, Range, RateSheet } from "@/types";

/** GST on jewellery in India: 3% on metal, stones and making when sold together. */
export const GST_RATE = 0.03;

export type PriceInput = {
  purity: Purity;
  weightGrams: number;
  makingPercent: number;
  stones?: Range;
};

export type PriceBreakup = {
  metal: Range;
  making: Range;
  stones: Range;
  subtotal: Range;
  gst: Range;
  total: Range;
};

const ZERO: Range = { low: 0, high: 0 };
const add = (...ranges: Range[]): Range => ranges.reduce((a, r) => ({ low: a.low + r.low, high: a.high + r.high }), ZERO);
const scale = (r: Range, f: number): Range => ({ low: r.low * f, high: r.high * f });
const round = (r: Range): Range => ({ low: Math.round(r.low), high: Math.round(r.high) });

/**
 * Estimates a piece's price as a range, the way a jeweller's bill is built:
 * metal value + making charge + stones, then GST on the lot. Pure function, no I/O.
 */
export function estimatePrice(input: PriceInput, rates: RateSheet): PriceBreakup {
  const weight = Math.max(0, input.weightGrams);
  const metal = scale(rates.perGram[input.purity], weight);
  const making = scale(metal, Math.max(0, input.makingPercent) / 100);
  const stones = input.stones ?? ZERO;
  const subtotal = add(metal, making, stones);
  const gst = scale(subtotal, GST_RATE);
  const total = add(subtotal, gst);
  return { metal: round(metal), making: round(making), stones: round(stones), subtotal: round(subtotal), gst: round(gst), total: round(total) };
}
