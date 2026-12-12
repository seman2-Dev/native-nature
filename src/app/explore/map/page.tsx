import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { MapPreview } from "@/components/map/map-preview";
import { countries } from "@/data/countries";
import { pageMetadata } from "@/lib/seo";

const description = "Choose a highlighted country on the world map, or use the list below. Only the eight countries in this collection are covered.";
export const metadata: Metadata = pageMetadata("World map", description, "/explore/map");

export default function MapPage() {
  return (
    <>
      <PageHeader title="World map" lead={description} crumbs={[{ label: "World map" }]} facts={[`${countries.length} countries highlighted`]} />
      <MapPreview showFullMapLink={false} />
      <Container className="pb-12">
        <nav aria-label="Countries in the collection">
          <h2 className="mb-3 text-subheading">All countries</h2>
          <ul className="flex flex-wrap gap-2">
            {countries.map((c) => <li key={c.id}><Link href={`/countries/${c.id}`} className="block rounded-pill border border-input px-4 py-2 text-sm hover:bg-accent">{c.name}</Link></li>)}
          </ul>
        </nav>
      </Container>
    </>
  );
}
