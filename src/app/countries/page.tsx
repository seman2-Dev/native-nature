import type { Metadata } from "next";
import { CatalogListing } from "@/components/discovery/catalog-listing";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { countries } from "@/data/countries";
import { species } from "@/data/species";
import { pageMetadata } from "@/lib/seo";

const description = "The eight countries in this collection, with their national symbols, species and natural wonders.";
export const metadata: Metadata = pageMetadata("Countries", description, "/countries");

export default function Page() {
  return (
    <>
      <PageHeader title="Countries" lead={description} crumbs={[{ label: "Countries" }]} facts={[`${countries.length} countries`, `${species.length} species records`, "Bangladesh has the most detail"]} />
      <Container className="py-10">
        <CatalogListing type="country" facets={["habitat"]} searchLabel="Search countries" noun={["country", "countries"]} />
      </Container>
    </>
  );
}
