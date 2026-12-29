import { allJewellery, collections } from "@/content/collections";
import { products } from "@/content/products";
import type { Collection, Product } from "@/types";

/** Read-only catalogue queries. Swap these for a CMS or database without touching pages. */

export const getCollections = (): Collection[] => collections;

export function getCollection(slug: string): Collection | undefined {
  if (slug === allJewellery.slug) return allJewellery;
  return collections.find((c) => c.slug === slug);
}

export function getProducts(collection?: string): Product[] {
  if (!collection || collection === allJewellery.slug) return products;
  return products.filter((p) => p.collection === collection);
}

export const getProduct = (slug: string): Product | undefined => products.find((p) => p.slug === slug);

/** Up to `limit` other pieces from the same collection, then the same ornament type. */
export function getRelated(product: Product, limit = 4): Product[] {
  const others = products.filter((p) => p.slug !== product.slug);
  const sameCollection = others.filter((p) => p.collection === product.collection);
  const sameType = others.filter((p) => p.type === product.type && p.collection !== product.collection);
  return [...sameCollection, ...sameType].slice(0, limit);
}

/** Featured pieces for the home page, one from each collection. */
export function getFeatured(): Product[] {
  return collections.map((c) => products.find((p) => p.collection === c.slug)).filter((p): p is Product => Boolean(p));
}
