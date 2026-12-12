import type { Metadata } from "next";
import Link from "next/link";
import { CatalogListing } from "@/components/discovery/catalog-listing";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { getThreatened } from "@/lib/lookup";
import { pageMetadata } from "@/lib/seo";

const description = "Species with a threatened IUCN Red List category confirmed by a source we read. Nothing here is estimated.";
export const metadata: Metadata = pageMetadata("Endangered species directory", description, "/endangered");

export default function EndangeredPage() {
  return (
    <>
      <PageHeader title="Endangered species" lead={description} crumbs={[{ label: "Endangered species" }]} facts={[`${getThreatened().length} with a confirmed category`]} />
      <Container className="space-y-6 py-10">
        <p className="max-w-2xl rounded-plate border bg-secondary p-4 text-sm">
          {getThreatened().length} species are listed. Other species are recorded without a category because their IUCN Red List entry has not been read,
          so leaving them out says nothing about how threatened they are. <Link href="/species" className="underline underline-offset-4">Browse all species</Link>.
        </p>
        <CatalogListing type="species" threatenedOnly facets={["country", "status"]} searchLabel="Search endangered species" noun={["species", "species"]} />
      </Container>
    </>
  );
}
