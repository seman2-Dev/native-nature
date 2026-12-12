"use client";

import { SaveButton } from "@/components/collection/save-button";
import { catalog, type ContentType } from "@/lib/catalog";
import type { FacetId } from "@/lib/filters";
import { ContentCard } from "./content-card";
import { Explorer, type ExplorerItem } from "./explorer";

/** A browsable list of one content type, with search, filters and sorting. */
export function CatalogListing({ type, threatenedOnly, facets, searchLabel, noun }: { type: ContentType; threatenedOnly?: boolean; facets: FacetId[]; searchLabel: string; noun: [string, string] }) {
  const items: ExplorerItem[] = catalog
    .filter((item) => item.type === type && (!threatenedOnly || (item.status && ["CR", "EN", "VU"].includes(item.status))))
    .map((item) => ({
      ...item,
      suggestion: { key: item.key, title: item.title, label: item.label, href: item.href },
      node: <ContentCard item={item} action={<SaveButton itemKey={item.key} name={item.title} />} />,
    }));
  return <Explorer items={items} facets={facets} searchLabel={searchLabel} noun={noun} />;
}
