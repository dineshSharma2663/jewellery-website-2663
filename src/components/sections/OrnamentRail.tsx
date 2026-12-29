"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ornaments } from "@/content/ornaments";
import { getImage } from "@/lib/images";

/** Shop by ornament: a swipeable rail with arch-topped cards and keyboard-reachable arrows. */
export function OrnamentRail() {
  const rail = useRef<HTMLUListElement>(null);
  const scrollBy = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section aria-labelledby="ornaments-title" className="bg-surface py-24 lg:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="ornaments-title" title="Shop by ornament" lead="Necklaces to payal, the way you would ask for them at the counter." />
          <div className="flex gap-2">
            <RailButton label="Previous ornaments" onClick={() => scrollBy(-1)} flip />
            <RailButton label="Next ornaments" onClick={() => scrollBy(1)} />
          </div>
        </div>
      </Container>
      <ul ref={rail} className="rail mt-12 flex gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:gap-6 lg:px-[max(3.5rem,calc((100vw_-_88rem)/2_+_3.5rem))]">
        {ornaments.map((o) => {
          const image = getImage(o.image);
          return (
            <li key={o.type} className="w-[68vw] shrink-0 sm:w-[17rem] lg:w-[19rem]">
              <Link href={`/collections/all?type=${o.type}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] bg-bg">
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 19rem, (min-width: 640px) 17rem, 68vw"
                    className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-quint)] group-hover:scale-[1.07] motion-reduce:transition-none"
                  />
                </div>
                <p className="mt-4 font-display text-[1.6rem] leading-tight">{o.plural}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function RailButton({ label, onClick, flip }: { label: string; onClick: () => void; flip?: boolean }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 transition-colors hover:border-ink hover:bg-ink hover:text-bg">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className={flip ? "rotate-180" : undefined}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
