import type { Metadata } from "next";
import { CatalogListing } from "@/components/discovery/catalog-listing";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { countries } from "@/data/countries";
import { species } from "@/data/species";
import { pageMetadata } from "@/lib/seo";

const description = "Every species record in the collection. Each page says what its sources support and whether an IUCN category is confirmed.";
export const metadata: Metadata = pageMetadata("Species", description, "/species");

export default function Page() {
  return (
    <>
      <PageHeader title="Species" lead={description} crumbs={[{ label: "Species" }]} facts={[`${species.length} records`, `${countries.length} countries`, `${species.filter((s) => s.status).length} with a confirmed IUCN category`]} />
      <Container className="py-10">
        <CatalogListing type="species" facets={["country", "habitat", "status"]} searchLabel="Search species by name or place" noun={["species", "species"]} />
      </Container>
    </>
  );
}
