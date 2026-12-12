import type { Metadata } from "next";
import { CatalogListing } from "@/components/discovery/catalog-listing";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { stories } from "@/data/stories";
import { pageMetadata } from "@/lib/seo";

const description = "Short reads, each statement linked to its source. Summaries written for this site.";
export const metadata: Metadata = pageMetadata("Nature stories", description, "/stories");

export default function Page() {
  return (
    <>
      <PageHeader title="Nature stories" lead={description} crumbs={[{ label: "Stories" }]} facts={[`${stories.length} stories`, "Every paragraph cites a source"]} />
      <Container className="py-10">
        <CatalogListing type="story" facets={["country"]} searchLabel="Search stories" noun={["story", "stories"]} />
      </Container>
    </>
  );
}
