"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { formatRange } from "@/lib/format";
import type { Purity, RateSheet } from "@/types";
import { estimatePrice, GST_RATE } from "./pricing";
import { purities, purityOrder } from "./purity";

/**
 * Lets a customer see how a jewellery price is built before they visit:
 * weight × rate, plus making charge, plus stones, plus GST. All numbers are ranges.
 */
export function PriceEstimator({ rates }: { rates: RateSheet }) {
  const uid = useId();
  const [purity, setPurity] = useState<Purity>("gold22");
  const [weight, setWeight] = useState("10");
  const [making, setMaking] = useState(12);
  const [stones, setStones] = useState("");

  const weightNum = Number(weight);
  const stonesNum = Number(stones || 0);
  const weightError = weight.trim() === "" ? "Enter the weight in grams." : !Number.isFinite(weightNum) || weightNum <= 0 ? "Weight must be more than 0 g." : weightNum > 2000 ? "Enter a weight under 2,000 g." : "";
  const stonesError = stones && (!Number.isFinite(stonesNum) || stonesNum < 0) ? "Enter the stone value in rupees, or leave it empty." : "";
  const valid = !weightError && !stonesError;
  const result = valid ? estimatePrice({ purity, weightGrams: weightNum, makingPercent: making, stones: stonesNum ? { low: stonesNum, high: stonesNum } : undefined }, rates) : null;

  const field = "h-12 w-full rounded-[3px] border border-line bg-raised px-4 text-ink transition-[border-color,box-shadow] focus:border-metal focus:shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-metal)_28%,transparent)] focus:outline-none";

  return (
    <div className="grid gap-10 rounded-[4px] border border-line bg-raised p-6 sm:p-8 lg:grid-cols-2 lg:gap-14 lg:p-10">
      <form className="grid gap-6" onSubmit={(e) => e.preventDefault()} aria-label="Price estimator">
        <div className="grid gap-2">
          <label htmlFor={`${uid}-purity`} className="text-[0.95rem] font-medium">Metal and purity</label>
          <select id={`${uid}-purity`} value={purity} onChange={(e) => setPurity(e.target.value as Purity)} className={field}>
            {purityOrder.map((p) => (
              <option key={p} value={p}>{purities[p].label} ({purities[p].hallmark})</option>
            ))}
          </select>
        </div>
        <div className="grid gap-2">
          <label htmlFor={`${uid}-weight`} className="text-[0.95rem] font-medium">Net weight in grams</label>
          <input
            id={`${uid}-weight`}
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value.replace(/[^0-9.]/g, ""))}
            aria-invalid={Boolean(weightError) || undefined}
            aria-describedby={weightError ? `${uid}-weight-error` : undefined}
            className={cn(field, weightError && "border-danger")}
          />
          {weightError ? <p id={`${uid}-weight-error`} className="text-[0.88rem] text-danger">{weightError}</p> : null}
        </div>
        <div className="grid gap-3">
          <div className="flex items-baseline justify-between">
            <label htmlFor={`${uid}-making`} className="text-[0.95rem] font-medium">Making charge</label>
            <span className="tabular text-[0.95rem]">{making}%</span>
          </div>
          <input id={`${uid}-making`} type="range" min={0} max={30} step={1} value={making} onChange={(e) => setMaking(Number(e.target.value))} className="w-full accent-[var(--color-metal)]" />
          <p className="text-[0.82rem] text-muted">Plain chains are often 8–12%, bridal and polki work 15–25%.</p>
        </div>
        <div className="grid gap-2">
          <label htmlFor={`${uid}-stones`} className="text-[0.95rem] font-medium">Stone value in rupees <span className="font-normal text-muted">(optional)</span></label>
          <input
            id={`${uid}-stones`}
            inputMode="numeric"
            value={stones}
            placeholder="0"
            onChange={(e) => setStones(e.target.value.replace(/[^0-9]/g, ""))}
            aria-invalid={Boolean(stonesError) || undefined}
            className={field}
          />
          {stonesError ? <p className="text-[0.88rem] text-danger">{stonesError}</p> : null}
        </div>
      </form>

      <div aria-live="polite" className="flex flex-col">
        <p className="text-[0.95rem] text-muted">Estimated price</p>
        <p className="tabular mt-2 font-display text-[clamp(2.2rem,1.6rem+2vw,3.2rem)] leading-none">{result ? formatRange(result.total) : "—"}</p>
        <dl className="mt-8 grid gap-3 border-t border-line pt-6 text-[0.95rem]">
          {(
            [
              ["Metal value", result?.metal],
              [`Making charge (${making}%)`, result?.making],
              ["Stones", result?.stones],
              [`GST (${GST_RATE * 100}%)`, result?.gst],
            ] as const
          ).map(([label, value]) => (
            <div key={label} className="flex justify-between gap-6">
              <dt className="text-muted">{label}</dt>
              <dd className="tabular text-right">{value ? formatRange(value) : "—"}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-auto pt-8 text-[0.82rem] text-muted">
          An estimate from the indicative rate range, not a quote. Your bill uses the day&rsquo;s rate at the counter, the exact weight on our scale and the piece&rsquo;s actual making charge.
        </p>
      </div>
    </div>
  );
}
