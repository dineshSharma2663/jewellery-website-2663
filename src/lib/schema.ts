import { site } from "@/config/site";
import { purities } from "@/features/rates/purity";
import type { Product } from "@/types";
import { getImage } from "./images";
import { absoluteUrl } from "./seo";

/** schema.org JewelryStore: helps search engines show address, hours and phone. */
export function storeSchema() {
  const a = site.contact.address;
  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.contact.phone,
    email: site.contact.email,
    foundingDate: String(site.establishedYear),
    address: { "@type": "PostalAddress", streetAddress: [a.line1, a.line2].filter(Boolean).join(", "), addressLocality: `${a.locality}, ${a.city}`, addressRegion: a.region, postalCode: a.postalCode, addressCountry: a.country },
    openingHours: "Tu-Su 11:00-20:30",
    sameAs: site.social.map((s) => s.href),
  };
}

/** Product without a price: prices on this site are estimates, and schema prices must be exact. */
export function productSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: getImage(product.image).src,
    material: purities[product.purity].label,
    brand: { "@type": "Brand", name: site.name },
    url: absoluteUrl(`/jewellery/${product.slug}`),
  };
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name, item: absoluteUrl(item.path) })),
  };
}
