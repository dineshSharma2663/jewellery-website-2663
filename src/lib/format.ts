const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Formats an ISO date (YYYY-MM-DD) as "28 December 2026" without touching the clock. */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const inrCompact = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** ₹1,15,500 (Indian digit grouping). */
export function formatINR(value: number): string {
  return inr.format(Math.round(value));
}

/** 1,15,500 without the symbol, for tight tables. */
export function formatNumber(value: number): string {
  return inrCompact.format(Math.round(value));
}

/** "₹11,550 – ₹11,820", or a single figure when both ends match. */
export function formatRange(range: { low: number; high: number }): string {
  if (Math.round(range.low) === Math.round(range.high)) return formatINR(range.low);
  return `${formatINR(range.low)} – ${formatINR(range.high)}`;
}
