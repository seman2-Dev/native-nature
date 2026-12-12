import type { Metadata } from "next";
import { CategoryGrid } from "@/components/home/category-grid";
import { EndangeredSpotlight } from "@/components/home/endangered-spotlight";
import { FeaturedCountries } from "@/components/home/featured-countries";
import { HeroSlider } from "@/components/home/hero-slider";
import { Newsletter } from "@/components/home/newsletter";
import { StoriesSection } from "@/components/home/stories-section";
import { WondersSection } from "@/components/home/wonders-section";
import { JsonLd } from "@/components/shared/json-ld";
import { MapPreview } from "@/components/map/map-preview";
import { siteConfig } from "@/config/site";

const title = `${siteConfig.name}: ${siteConfig.tagline}`;
export const metadata: Metadata = {
  title: { absolute: title },
  alternates: { canonical: "/" },
  openGraph: { type: "website", title, description: siteConfig.description, url: "/", siteName: siteConfig.name },
  twitter: { card: "summary", title, description: siteConfig.description },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: siteConfig.name, description: siteConfig.description, url: siteConfig.url }} />
      <HeroSlider />
      <FeaturedCountries />
      <CategoryGrid />
      <EndangeredSpotlight />
      <MapPreview />
      <StoriesSection />
      <WondersSection />
      <Newsletter />
    </>
  );
}
