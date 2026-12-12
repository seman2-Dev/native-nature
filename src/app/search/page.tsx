import type { Metadata } from "next";
import { SearchResults } from "@/components/discovery/search-results";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { pageMetadata } from "@/lib/seo";

const description = "Search and filter countries, species, natural wonders, stories and categories.";
export const metadata: Metadata = pageMetadata("Search", description, "/search");

export default function SearchPage() {
  return (
    <>
      <PageHeader title="Search and discover" lead={description} crumbs={[{ label: "Search" }]} />
      <Container className="py-10">
        <SearchResults />
      </Container>
    </>
  );
}
