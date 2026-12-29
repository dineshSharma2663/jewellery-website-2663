import { images, type ImageKey } from "@/content/images";
import type { SiteImage } from "@/types";

/** Looks up a photo by key; unknown keys fall back to the showroom so a typo never breaks a page. */
export function getImage(key: string): SiteImage {
  return (images as Record<string, SiteImage>)[key] ?? images.showroom;
}

export type { ImageKey };
