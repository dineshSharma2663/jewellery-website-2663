import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { purities, purityOrder } from "@/features/rates/purity";
import { formatDate, formatNumber } from "@/lib/format";
import type { RateSheet } from "@/types";

/** A jeweller's rate board: indicative ranges, clearly dated and labelled. */
export function RateBoard({ rates }: { rates: RateSheet }) {
  const shown = purityOrder.filter((p) => p !== "gold14");
  return (
    <section aria-labelledby="rates-title" className="bg-feature py-14 text-on-feature">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="rates-title" className="font-display text-h3">Today&rsquo;s indicative rates</h2>
            <p className="mt-2 text-[0.92rem] text-feature-muted">Per 10 grams, range on {formatDate(rates.asOf)}. Before 3% GST and making charges.</p>
          </div>
          <Link href="/rates" className="text-[0.95rem] text-feature-metal underline decoration-1 underline-offset-[6px] hover:text-on-feature">
            Rates and price calculator
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] bg-feature-line sm:grid-cols-3 lg:grid-cols-5">
          {shown.map((p) => {
            const r = rates.perGram[p];
            return (
              <li key={p} className="bg-feature p-5 lg:p-6">
                <p className="text-[0.85rem] text-feature-muted">{purities[p].label}</p>
                <p className="tabular mt-3 font-display text-[1.45rem] leading-tight text-feature-metal lg:text-[1.65rem]">
                  ₹{formatNumber(r.low * 10)}
                </p>
                <p className="tabular text-[0.85rem] text-feature-muted">to ₹{formatNumber(r.high * 10)}</p>
                <p className="mt-3 text-[0.75rem] text-feature-muted">Hallmark {purities[p].hallmark}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 max-w-[70ch] text-[0.82rem] text-feature-muted">{rates.note}</p>
      </Container>
    </section>
  );
}
