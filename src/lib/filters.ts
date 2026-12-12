import { countries } from "@/data/countries";
import { habitatLabels } from "@/data/habitats";
import type { Facets } from "@/lib/catalog";
import { search, type Searchable } from "@/lib/search";
import { IUCN_STATUSES } from "@/types/conservation";

export type FacetId = keyof Facets;
export type SortOrder = "default" | "az" | "za";
export type Selection = Partial<Record<FacetId, string>>;

export interface Filterable extends Searchable {
  key: string;
  title: string;
  facets: Facets;
}

const typeLabels = {
  countries: "Countries", species: "Species", flowers: "Flowers", plants: "Plants", trees: "Trees", fruits: "Fruits",
  wildlife: "Wildlife", birds: "Birds", endangered: "Endangered species", wonders: "Natural wonders",
  stories: "Nature stories", categories: "Categories",
};
const kindLabels = { plants: "Plants", animals: "Animals", symbols: "National symbols", conservation: "Conservation", places: "Places" };
const hasLabels = { species: "Species", symbols: "National symbols without a species page", wonders: "Natural wonders", nothing: "No entries yet" };

/** The order of the keys is the order options are listed in. */
const optionLabels: Record<FacetId, Record<string, string>> = {
  type: typeLabels,
  country: Object.fromEntries(countries.map((c) => [c.id, c.name])),
  habitat: habitatLabels,
  status: IUCN_STATUSES,
  kind: kindLabels,
  has: hasLabels,
};

export const facetLabels: Record<FacetId, string> = {
  country: "Country", type: "Content type", habitat: "Habitat", status: "Conservation status", kind: "Category type", has: "Available content",
};

export const getOptionLabel = (facet: FacetId, value: string) => optionLabels[facet][value] ?? value;

/** Reads only known values from the address bar. */
export function readState(params: URLSearchParams, facets: FacetId[]) {
  const selection: Selection = {};
  for (const facet of facets) {
    const value = params.get(facet);
    if (value && value in optionLabels[facet]) selection[facet] = value;
  }
  const sort = params.get("sort");
  return { query: params.get("q") ?? "", selection, sort: (sort === "az" || sort === "za" ? sort : "default") as SortOrder };
}

export function writeState({ query, selection, sort }: ReturnType<typeof readState>): string {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  for (const [facet, value] of Object.entries(selection)) if (value) params.set(facet, value);
  if (sort !== "default") params.set("sort", sort);
  return params.toString();
}

const matches = (item: Filterable, selection: Selection) =>
  Object.entries(selection).every(([facet, value]) => !value || item.facets[facet as FacetId]?.includes(value));

/** Query, then every filter (all must match), then sort. */
export function applyState<T extends Filterable>(items: T[], { query, selection, sort }: ReturnType<typeof readState>): T[] {
  const found = (query.trim() ? search(items, query) : items).filter((item) => matches(item, selection));
  if (sort === "default") return found;
  const direction = sort === "az" ? 1 : -1;
  return [...found].sort((a, b) => direction * a.title.localeCompare(b.title, "en"));
}

/**
 * Options that really occur among items matching the query and content type,
 * so a filter never offers a value the data does not hold.
 */
export function getOptions(items: Filterable[], facet: FacetId, state: ReturnType<typeof readState>): string[] {
  const scope = applyState(items, { ...state, sort: "default", selection: facet === "type" ? {} : { type: state.selection.type } });
  const present = new Set(scope.flatMap((item) => item.facets[facet] ?? []));
  const selected = state.selection[facet];
  if (selected) present.add(selected);
  return Object.keys(optionLabels[facet]).filter((value) => present.has(value));
}
