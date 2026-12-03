/** Single source for brand strings. Change the name here only. */
export const siteConfig = {
  name: "NativeNature",
  tagline: "Discover the Natural Heritage of Every Nation.",
  description:
    "Explore countries, their native species and the plants and animals that need protection.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
