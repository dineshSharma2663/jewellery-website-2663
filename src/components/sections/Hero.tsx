import { ArchFrame } from "@/components/art/ArchFrame";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { images } from "@/content/images";
import { site } from "@/config/site";
import { formatDate, formatRange } from "@/lib/format";
import type { RateSheet } from "@/types";

/** The one orchestrated moment: the arch outline draws in, the photo settles, a light sweep crosses the headline. */
export function Hero({ rates }: { rates: RateSheet }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-10 lg:pb-28 lg:pt-16">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6 xl:col-span-6">
          <p className="text-[0.95rem] text-muted">{site.tagline}</p>
          <h1 id="hero-title" className="mt-6 text-display">
            <span className="sheen">Jewellery that becomes family history</span>
          </h1>
          <p className="mt-8 max-w-[38rem] text-lead text-muted">
            Hallmarked gold, polki, diamonds and silver, made by our own karigars a short walk from the showroom, and weighed in front of you.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/collections" size="lg">Explore collections</Button>
            <Button href="/visit#appointment" size="lg" variant="outline">Book a visit</Button>
          </div>
          <dl className="mt-14 grid max-w-[34rem] grid-cols-2 gap-6 border-t border-line pt-6">
            <div>
              <dt className="text-[0.85rem] text-muted">22 karat gold, per gram</dt>
              <dd className="tabular mt-1 font-display text-[1.6rem] leading-tight">{formatRange(rates.perGram.gold22)}</dd>
            </div>
            <div>
              <dt className="text-[0.85rem] text-muted">Silver 999, per gram</dt>
              <dd className="tabular mt-1 font-display text-[1.6rem] leading-tight">{formatRange(rates.perGram.silver999)}</dd>
            </div>
            <p className="col-span-2 text-[0.8rem] text-muted">Indicative range on {formatDate(rates.asOf)}, before GST and making charges.</p>
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-[30rem] lg:col-span-6 lg:max-w-none lg:pl-10 xl:pl-20">
          <ArchFrame image={images.bridalRed} sizes="(min-width: 1024px) 42vw, 90vw" preload drawOutline />
        </div>
      </Container>
    </section>
  );
}
