import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Collection } from "@/types";
import { CollectionCard } from "./CollectionCard";

/** Six collections in an asymmetric mosaic: bridal leads, the rest follow. */
export function CollectionsMosaic({ collections }: { collections: Collection[] }) {
  const [lead, ...rest] = collections;
  return (
    <section aria-labelledby="collections-title" className="py-24 lg:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="collections-title" title="Collections" lead="From a wedding trousseau to a chain for every day, each made and finished in our own workshop." />
          <Button href="/collections/all" variant="outline">See all jewellery</Button>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-[repeat(2,minmax(18rem,1fr))]">
          <Reveal className="sm:col-span-2 lg:col-span-7 lg:row-span-2">
            <CollectionCard collection={lead} size="lg" sizes="(min-width: 1024px) 56vw, 100vw" className="aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:h-full" />
          </Reveal>
          {rest.slice(0, 2).map((c, i) => (
            <Reveal key={c.slug} delay={0.08 * (i + 1)} className="lg:col-span-5">
              <CollectionCard collection={c} sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] lg:aspect-auto lg:h-full" />
            </Reveal>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {rest.slice(2).map((c, i) => (
            <Reveal key={c.slug} delay={0.08 * i}>
              <CollectionCard collection={c} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/5]" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
