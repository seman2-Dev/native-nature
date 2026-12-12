import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getImage } from "@/data/images";

export function pageMetadata(title: string, description: string, path: string, photoId?: string): Metadata {
  const photo = getImage(photoId);
  // Without a photo of its own, a page advertises the generated default card (app/opengraph-image.tsx).
  const image = photo?.url ? { url: photo.url, alt: photo.alt } : { url: "/opengraph-image", alt: `${siteConfig.name}: ${siteConfig.tagline}`, width: 1200, height: 630 };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", title: `${title} | ${siteConfig.name}`, description, url: path, siteName: siteConfig.name, images: [image] },
    twitter: { card: "summary_large_image", title: `${title} | ${siteConfig.name}`, description, images: [image] },
  };
}
