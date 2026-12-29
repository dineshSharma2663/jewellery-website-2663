import type { MetadataRoute } from "next";
import { allJewellery } from "@/content/collections";
import { products } from "@/content/products";
import { getCollections } from "@/features/catalog/queries";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/collections", "/rates", "/offers", "/about", "/visit", "/privacy"].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/rates" ? ("daily" as const) : ("weekly" as const),
    priority: path === "/" ? 1 : 0.7,
  }));
  const collections = [...getCollections(), allJewellery].map((c) => ({ url: absoluteUrl(`/collections/${c.slug}`), changeFrequency: "weekly" as const, priority: 0.8 }));
  const pieces = products.map((p) => ({ url: absoluteUrl(`/jewellery/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.6 }));
  return [...pages, ...collections, ...pieces];
}
