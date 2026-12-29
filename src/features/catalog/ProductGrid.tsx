"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, useSyncExternalStore } from "react";
import { ProductCard } from "@/components/sections/ProductCard";
import { ornaments } from "@/content/ornaments";
import { purities } from "@/features/rates/purity";
import { estimatePrice } from "@/features/rates/pricing";
import { cn } from "@/lib/cn";
import type { OrnamentType, Product, RateSheet } from "@/types";

type Metal = "all" | "gold" | "silver";
type Sort = "featured" | "low" | "high";

const noop = () => () => {};
const readType = () => new URLSearchParams(window.location.search).get("type") ?? "";
const EASE = [0.22, 1, 0.36, 1] as const;

/** Filter by ornament and metal, sort by estimated price. The ?type= link from the home page pre-selects an ornament. */
export function ProductGrid({ products, rates }: { products: Product[]; rates: RateSheet }) {
  const requested = useSyncExternalStore(noop, readType, () => "");
  const [chosenType, setChosenType] = useState<string | null>(null);
  const [metal, setMetal] = useState<Metal>("all");
  const [sort, setSort] = useState<Sort>("featured");
  const reduce = useReducedMotion();

  const available = ornaments.filter((o) => products.some((p) => p.type === o.type));
  const requestedValid = available.some((o) => o.type === requested) ? requested : "";
  const type = chosenType ?? requestedValid;

  const chooseType = (t: string) => {
    setChosenType(t);
    const url = new URL(window.location.href);
    if (t) url.searchParams.set("type", t);
    else url.searchParams.delete("type");
    window.history.replaceState(null, "", url);
  };

  const price = (p: Product) => estimatePrice({ purity: p.purity, weightGrams: p.weightGrams, makingPercent: p.makingPercent, stones: p.stones?.value }, rates).total.low;
  const shown = products
    .filter((p) => !type || p.type === (type as OrnamentType))
    .filter((p) => metal === "all" || purities[p.purity].metal === metal)
    .sort((a, b) => (sort === "low" ? price(a) - price(b) : sort === "high" ? price(b) - price(a) : 0));

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Ornament" className="rail -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          <Chip selected={!type} onClick={() => chooseType("")}>All</Chip>
          {available.map((o) => (
            <Chip key={o.type} selected={type === o.type} onClick={() => chooseType(o.type)}>{o.plural}</Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="metal-filter">Metal</label>
          <select id="metal-filter" value={metal} onChange={(e) => setMetal(e.target.value as Metal)} className="h-10 rounded-full border border-line bg-raised px-4 text-[0.9rem]">
            <option value="all">Gold and silver</option>
            <option value="gold">Gold only</option>
            <option value="silver">Silver only</option>
          </select>
          <label className="sr-only" htmlFor="sort">Sort</label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-10 rounded-full border border-line bg-raised px-4 text-[0.9rem]">
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </div>
      </div>

      <p className="mt-6 text-[0.9rem] text-muted" aria-live="polite">{shown.length} {shown.length === 1 ? "piece" : "pieces"}</p>

      {shown.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-display text-[1.8rem]">Nothing here in that metal yet</p>
          <p className="mt-2 text-muted">Try gold and silver, or another ornament. We can also make it for you.</p>
        </div>
      ) : (
        <motion.ul layout={!reduce} className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-3 lg:gap-x-6 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <ProductCard product={p} rates={rates} sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 50vw" />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}

function Chip({ selected, onClick, children }: { selected: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn("h-10 shrink-0 rounded-full border px-4 text-[0.9rem] transition-colors", selected ? "border-metal bg-metal text-on-metal" : "border-line hover:border-ink/40")}
    >
      {children}
    </button>
  );
}
