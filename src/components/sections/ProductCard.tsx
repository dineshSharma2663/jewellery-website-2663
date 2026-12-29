import Image from "next/image";
import Link from "next/link";
import { purities } from "@/features/rates/purity";
import { estimatePrice } from "@/features/rates/pricing";
import { formatRange } from "@/lib/format";
import { getImage } from "@/lib/images";
import type { Product, RateSheet } from "@/types";

/** A piece in the catalogue, with its weight and an estimated price range. */
export function ProductCard({ product, rates, sizes }: { product: Product; rates: RateSheet; sizes: string }) {
  const image = getImage(product.image);
  const estimate = estimatePrice({ purity: product.purity, weightGrams: product.weightGrams, makingPercent: product.makingPercent, stones: product.stones?.value }, rates);
  return (
    <Link href={`/jewellery/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-surface">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-quint)] group-hover:scale-[1.06] motion-reduce:transition-none"
        />
        <span className="absolute left-3 top-3 rounded-full bg-bg/85 px-2.5 py-1 text-[0.75rem] backdrop-blur-sm">{purities[product.purity].hallmark}</span>
      </div>
      <h3 className="mt-4 font-display text-[1.45rem] leading-tight">{product.name}</h3>
      <p className="mt-1 text-[0.88rem] text-muted">
        {purities[product.purity].label}, {product.weightGrams} g{product.stones ? `, ${product.stones.label.toLowerCase()}` : ""}
      </p>
      <p className="tabular mt-2 text-[0.95rem]">
        <span className="text-muted">Est. </span>
        {formatRange(estimate.total)}
      </p>
    </Link>
  );
}
