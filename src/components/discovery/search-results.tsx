"use client";

import { SaveButton } from "@/components/collection/save-button";
import { catalog } from "@/lib/catalog";
import { ContentCard } from "./content-card";
import { Explorer, type ExplorerItem } from "./explorer";

const items: ExplorerItem[] = catalog.map((item) => ({
  ...item,
  suggestion: { key: item.key, title: item.title, label: item.label, href: item.href },
  node: <ContentCard item={item} action={<SaveButton itemKey={item.key} name={item.title} />} />,
}));

export const SearchResults = () => <Explorer items={items} facets={["type", "country", "habitat", "status", "kind", "has"]} searchLabel="Search names, places and descriptions" noun={["result", "results"]} />;
