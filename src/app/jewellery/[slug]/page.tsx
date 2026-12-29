import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/layout/JsonLd";
import { ProductCard } from "@/components/sections/ProductCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SampleTag } from "@/components/ui/SampleTag";
import { ornamentLabel } from "@/content/ornaments";
import { products } from "@/content/products";
import { site } from "@/config/site";
import { getCollection, getProduct, getRelated } from "@/features/catalog/queries";
import { estimatePrice, GST_RATE } from "@/features/rates/pricing";
import { purities } from "@/features/rates/purity";
import { ratesProvider } from "@/features/rates/provider";
import { contactLinks } from "@/lib/contact";
import { formatDate, formatRange } from "@/lib/format";
import { getImage } from "@/lib/images";
import { breadcrumbSchema, productSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

/** Every piece is prerendered from the catalogue; nothing here waits on the request. */
export const instant = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/jewellery/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({ title: product.name, description: product.description, path: `/jewellery/${slug}`, image: getImage(product.image).src });
}

export default async function ProductPage({ params }: PageProps<"/jewellery/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const rates = await ratesProvider.getRates();
  const collection = getCollection(product.collection);
  const image = getImage(product.image);
  const purity = purities[product.purity];
  const price = estimatePrice({ purity: product.purity, weightGrams: product.weightGrams, makingPercent: product.makingPercent, stones: product.stones?.value }, rates);
  const related = getRelated(product);

  const facts: Array<[string, string]> = [
    ["Metal", purity.label],
    ["Hallmark", `BIS ${purity.hallmark} with HUID`],
    ["Net weight", `${product.weightGrams} g`],
    ["Ornament", ornamentLabel(product.type)],
    ...(product.stones ? ([["Stones", product.stones.label]] as Array<[string, string]>) : []),
  ];

  return (
    <>
      <section className="pb-20 pt-8 lg:pb-28 lg:pt-12">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-[0.9rem] text-muted">
            <Link href="/collections" className="hover:text-ink">Collections</Link>
            <span aria-hidden="true"> / </span>
            {collection ? <Link href={`/collections/${collection.slug}`} className="hover:text-ink">{collection.title}</Link> : null}
            <span aria-hidden="true"> / </span>
            <span aria-current="page" className="text-ink">{product.name}</span>
          </nav>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-[3px] bg-surface lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
                <Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-quint)] group-hover:scale-[1.08] motion-reduce:transition-none" />
              </div>
            </div>
            <div className="lg:col-span-5">
              <SampleTag label="Sample piece" className="text-muted" />
              <h1 className="mt-4 text-h1">{product.name}</h1>
              <p className="mt-5 text-lead text-muted">{product.description}</p>

              <div className="mt-8 rounded-[4px] border border-line bg-raised p-6">
                <p className="text-[0.9rem] text-muted">Estimated price today</p>
                <p className="tabular mt-1 font-display text-[2.4rem] leading-tight">{formatRange(price.total)}</p>
                <dl className="mt-5 grid gap-2.5 border-t border-line pt-5 text-[0.92rem]">
                  <Row label={`Metal, ${product.weightGrams} g × day's rate`} value={formatRange(price.metal)} />
                  <Row label={`Making charge, ${product.makingPercent}%`} value={formatRange(price.making)} />
                  {product.stones ? <Row label={product.stones.label} value={formatRange(price.stones)} /> : null}
                  <Row label={`GST, ${GST_RATE * 100}%`} value={formatRange(price.gst)} />
                </dl>
                <p className="mt-5 text-[0.8rem] text-muted">
                  Based on the indicative rate range of {formatDate(rates.asOf)}. Your bill shows the exact weight, the day&rsquo;s rate and the HUID.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`/visit?product=${product.slug}&interest=${product.collection}#appointment`} size="lg">Book to try this on</Button>
                {site.features.showWhatsApp ? <Button href={contactLinks.whatsappFor(`the ${product.name}`)} size="lg" variant="outline">Ask on WhatsApp</Button> : null}
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-8">
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[0.85rem] text-muted">{k}</dt>
                    <dd className="mt-1">{v}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-8 grid gap-2.5">
                {product.details.map((d) => (
                  <li key={d} className="flex gap-3"><span aria-hidden="true" className="mt-[0.8em] h-px w-4 shrink-0 bg-metal" />{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {related.length ? (
        <section aria-labelledby="related-title" className="border-t border-line py-20 lg:py-24">
          <Container>
            <h2 id="related-title" className="text-h2">You may also like</h2>
            <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
              {related.map((p) => (
                <li key={p.slug}><ProductCard product={p} rates={rates} sizes="(min-width: 1024px) 22vw, 50vw" /></li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}
      <JsonLd data={[productSchema(product), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Collections", path: "/collections" }, { name: product.name, path: `/jewellery/${product.slug}` }])]} />
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6">
      <dt className="text-muted">{label}</dt>
      <dd className="tabular text-right">{value}</dd>
    </div>
  );
}
