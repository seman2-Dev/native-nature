import type { Metadata } from "next";
import { CollectionView } from "@/components/collection/collection-view";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = { ...pageMetadata("My Nature Collection", "The countries, species, places and stories you have saved in this browser.", "/my-collection"), robots: { index: false } };

export default function CollectionPage() {
  return (
    <>
      <PageHeader title="My Nature Collection" lead="The places, species and stories you have saved. They are kept in this browser only, with no account." crumbs={[{ label: "My collection" }]} />
      <Container className="py-10">
        <CollectionView />
      </Container>
    </>
  );
}
