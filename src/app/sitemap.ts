import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { countries } from "@/data/countries";
import { species } from "@/data/species";
import { stories } from "@/data/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/countries", "/species", "/endangered", "/stories", "/explore/map", "/search", "/about", "/privacy", "/terms",
    ...countries.map((c) => `/countries/${c.id}`),
    ...species.map((s) => `/species/${s.id}`),
    ...categories.map((c) => `/categories/${c.id}`),
    ...stories.map((s) => `/stories/${s.id}`),
  ];
  return paths.map((path) => ({ url: new URL(path, siteConfig.url).toString() }));
}
