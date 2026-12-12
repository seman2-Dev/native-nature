import { resolveSiteUrl } from "@/lib/site-url";

const site = resolveSiteUrl({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
});

/** Single source for brand strings. Change the name here only. */
export const siteConfig = {
  name: "NativeNature",
  tagline: "Discover the Natural Heritage of Every Nation.",
  description:
    "Explore countries, their native species and the plants and animals that need protection.",
  url: site.url,
  /** False when no public address is set: canonical, Open Graph and sitemap URLs then point at localhost. */
  urlConfigured: site.configured,
} as const;
