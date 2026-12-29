import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { getImage } from "@/lib/images";
import type { Collection } from "@/types";

type Props = { collection: Collection; className?: string; sizes: string; size?: "lg" | "md" };

/** A collection as a photograph you can step into: slow zoom and a rising caption on hover. */
export function CollectionCard({ collection, className, sizes, size = "md" }: Props) {
  const image = getImage(collection.image);
  return (
    <Link href={`/collections/${collection.slug}`} className={cn("group relative block overflow-hidden rounded-[3px] bg-surface", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-quint)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,color-mix(in_oklab,var(--color-feature)_82%,transparent))]" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-on-feature lg:p-8">
        <h3 className={cn("font-display leading-none", size === "lg" ? "text-[clamp(2.4rem,1.6rem+2.4vw,3.8rem)]" : "text-[clamp(1.8rem,1.4rem+1vw,2.4rem)]")}>{collection.title}</h3>
        <p className="mt-2 max-w-[30ch] text-[0.95rem] text-on-feature/80 transition-transform duration-700 ease-[var(--ease-out-quint)] group-hover:-translate-y-0.5">{collection.tagline}</p>
      </div>
    </Link>
  );
}
