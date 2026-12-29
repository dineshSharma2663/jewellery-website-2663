import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/layout/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { VisitCta } from "@/components/sections/VisitCta";
import { Container } from "@/components/ui/Container";
import { allJewellery } from "@/content/collections";
import { getCollection, getCollections, getProducts } from "@/features/catalog/queries";
import { ProductGrid } from "@/features/catalog/ProductGrid";
import { ratesProvider } from "@/features/rates/provider";
import { formatDate } from "@/lib/format";
import { getImage } from "@/lib/images";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

/** Every collection is prerendered; filtering happens in the browser, so no shared Suspense shell is needed. */
export const instant = false;

export function generateStaticParams() {
  return [...getCollections(), allJewellery].map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return pageMetadata({ title: c.slug === "all" ? c.title : `${c.title} jewellery`, description: c.description, path: `/collections/${slug}` });
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const rates = await ratesProvider.getRates();
  const products = getProducts(slug);

  return (
    <>
      <PageHero
        crumbs={
          <nav aria-label="Breadcrumb" className="mb-8 text-[0.9rem] text-muted">
            <Link href="/collections" className="hover:text-ink">Collections</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page" className="text-ink">{collection.title}</span>
          </nav>
        }
        title={collection.title}
        lead={collection.description}
        image={getImage(collection.cover)}
      />
      <section className="pb-24 pt-12 lg:pt-16">
        <Container>
          <ProductGrid products={products} rates={rates} />
          <p className="mt-16 max-w-[70ch] text-[0.85rem] text-muted">
            All pieces and weights are samples. Estimates use the indicative rate range of {formatDate(rates.asOf)}, the piece&rsquo;s making charge and 3% GST. The final price is set at the counter on the day.
          </p>
        </Container>
      </section>
      <VisitCta />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Collections", path: "/collections" }, { name: collection.title, path: `/collections/${slug}` }])} />
    </>
  );
}
