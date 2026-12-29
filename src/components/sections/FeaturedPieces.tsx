import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Product, RateSheet } from "@/types";
import { ProductCard } from "./ProductCard";

export function FeaturedPieces({ products, rates }: { products: Product[]; rates: RateSheet }) {
  return (
    <section aria-labelledby="featured-title" className="py-24 lg:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading id="featured-title" title="On the counter this week" lead="A piece from each collection. Estimates use today's indicative rate range and include GST." />
          <Button href="/collections/all" variant="outline">Browse every piece</Button>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-3 lg:gap-x-6">
          {products.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 3) * 0.06}>
              <ProductCard product={p} rates={rates} sizes="(min-width: 1024px) 30vw, 50vw" />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
