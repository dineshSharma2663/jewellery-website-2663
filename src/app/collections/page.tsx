import { CollectionCard } from "@/components/sections/CollectionCard";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { allJewellery } from "@/content/collections";
import { getCollections, getProducts } from "@/features/catalog/queries";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jewellery collections",
  description: "Bridal, polki and kundan, everyday gold, diamonds, silver and men's jewellery from a Karol Bagh jeweller.",
  path: "/collections",
});

export default function CollectionsPage() {
  const collections = [...getCollections(), allJewellery];
  return (
    <>
      <PageHero title="Collections" lead="Six collections and one workshop. Every piece is hallmarked, weighed in front of you and finished by hand." />
      <section className="pb-28 pt-10">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={(i % 3) * 0.06}>
                <CollectionCard collection={c} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/5]" />
                <p className="mt-3 text-[0.9rem] text-muted">{getProducts(c.slug).length} pieces</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
