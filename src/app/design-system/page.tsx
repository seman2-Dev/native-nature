import type { Metadata } from "next";
import { PageHero } from "@/components/shared/page-hero";
import { Showcase } from "./showcase";

export const metadata: Metadata = { title: "Design system", robots: { index: false, follow: false } };

export default function DesignSystemPage() {
  return (
    <>
      <PageHero
        title="Design system"
        subtitle="Colour, type and components for NATIVENATURE. Species shown here are made-up samples."
        crumbs={[{ label: "Home", href: "/" }, { label: "Design system" }]}
        image={{ alt: "Sample page photograph" }}
      />
      <Showcase />
    </>
  );
}
