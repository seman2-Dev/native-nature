import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { DemoFlag } from "@/components/shared/demo-flag";
import { PageHero } from "@/components/shared/page-hero";
import { siteConfig } from "@/config/site";
import { Showcase } from "./showcase";

export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } };

export default function DesignSystemPage() {
  return (
    <>
      <PageHero
        title="Design system"
        subtitle={`Colour, type and components for ${siteConfig.name}.`}
        crumbs={[{ label: "Home", href: "/" }, { label: "Design system" }]}
        image={{ alt: "Demo page photograph" }}
      />
      <Container className="pt-8">
        <DemoFlag className="text-sm">Preview page. All species, countries and text samples below are demo data, not real information.</DemoFlag>
      </Container>
      <Showcase />
    </>
  );
}
