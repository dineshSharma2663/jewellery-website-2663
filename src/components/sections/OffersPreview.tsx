import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Offer } from "@/types";
import { OfferCard } from "./OfferCard";

export function OffersPreview({ offers }: { offers: Offer[] }) {
  return (
    <section aria-labelledby="offers-title" className="bg-surface py-24 lg:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="offers-title" title="Offers and exchange" lead="Clear terms, real end dates, and nothing that applies only to the fine print." />
          <Button href="/offers" variant="outline">All offers</Button>
        </div>
        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {offers.slice(0, 3).map((o, i) => (
            <Reveal as="li" key={o.slug} delay={i * 0.07}>
              <OfferCard offer={o} sizes="(min-width: 768px) 32vw, 100vw" />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
