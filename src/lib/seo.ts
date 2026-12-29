import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMeta = { title: string; description: string; path: string; image?: string };

/** Builds consistent per-page metadata (canonical URL + Open Graph). */
export function pageMetadata({ title, description, path, image }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).toString();
}
