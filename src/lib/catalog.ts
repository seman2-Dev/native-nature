import { categories } from "@/data/categories";
import { countries } from "@/data/countries";
import { habitatLabels, speciesHabitats, wonderHabitats } from "@/data/habitats";
import { species } from "@/data/species";
import { speciesProfiles } from "@/data/species-profiles";
import { stories } from "@/data/stories";
import { wonders } from "@/data/wonders";
import { getCountryNames, getSpecies, getSpeciesByCountry, getSymbolRoles } from "@/lib/lookup";
import type { Searchable } from "@/lib/search";
import { IUCN_STATUSES, type IucnStatus } from "@/types/conservation";
import type { SpeciesGroup } from "@/types/content";

export type ContentType = "country" | "species" | "category" | "wonder" | "story";
export type Facets = Partial<Record<"type" | "country" | "habitat" | "status" | "kind" | "has", string[]>>;

/** Everything that can be searched, filtered or saved. */
export interface CatalogItem extends Searchable {
  /** Stable "type:id" key; also what the collection stores. */
  key: string;
  type: ContentType;
  title: string;
  label: string;
  href: string;
  summary: string;
  scientificName?: string;
  status?: IucnStatus;
  photoId?: string;
  facets: Facets;
}

const unique = <T,>(list: T[]) => [...new Set(list)];
const threatened = (code?: string) => code === "CR" || code === "EN" || code === "VU";

const groupInfo: Record<SpeciesGroup, { label: string; types: string[] }> = {
  flower: { label: "Flower", types: ["flowers", "plants"] },
  tree: { label: "Tree", types: ["trees", "plants"] },
  fruit: { label: "Fruit", types: ["fruits", "plants"] },
  bird: { label: "Bird", types: ["birds"] },
  wildlife: { label: "Wildlife", types: ["wildlife"] },
  plant: { label: "Plant", types: ["plants"] },
  reptile: { label: "Reptile", types: ["wildlife"] },
  amphibian: { label: "Amphibian", types: ["wildlife"] },
  fish: { label: "Fish", types: ["wildlife"] },
  invertebrate: { label: "Invertebrate", types: ["wildlife"] },
};

const categoryKind: Record<string, string> = {
  "national-flowers": "symbols", flowers: "plants", plants: "plants", trees: "plants", fruits: "plants",
  "medicinal-plants": "plants", "rare-plants": "plants", wildlife: "animals", birds: "animals",
  "endangered-species": "conservation", "natural-ecosystems": "places", "natural-wonders": "places",
};

const countryItems: CatalogItem[] = countries.map((c) => {
  const recorded = getSpeciesByCountry(c.id);
  const places = wonders.filter((w) => w.countryId === c.id);
  return {
    key: `country:${c.id}`, type: "country", title: c.name, label: "Country", href: `/countries/${c.id}`,
    summary: c.intro.text, photoId: c.heroPhotoId,
    facets: { type: ["countries"], country: [c.id], habitat: unique(places.flatMap((p) => wonderHabitats[p.id] ?? [])) },
    names: [c.name],
    keywords: [...c.symbols.flatMap((s) => [s.name, s.scientificName ?? ""]), ...recorded.map((s) => s.name), ...places.map((p) => p.name)],
    text: [c.intro.text, c.symbolNote ?? ""],
  };
});

const speciesItems: CatalogItem[] = species.map((s) => {
  const profile = speciesProfiles[s.id] ?? {};
  const group = groupInfo[s.group];
  const habitats = speciesHabitats[s.id] ?? [];
  const isThreatened = threatened(s.status?.code);
  return {
    key: `species:${s.id}`, type: "species", title: s.name, label: group.label, href: `/species/${s.id}`,
    summary: s.note, scientificName: s.scientificName, status: s.status?.code, photoId: s.photoId,
    facets: {
      type: ["species", ...group.types, ...(isThreatened ? ["endangered"] : [])],
      country: s.recordedIn, habitat: habitats, status: s.status ? [s.status.code] : [],
    },
    names: [s.name, s.scientificName ?? "", ...(profile.localNames?.map((n) => n.text) ?? [])],
    keywords: [
      group.label, ...group.types, getCountryNames(s.recordedIn), ...habitats.map((h) => habitatLabels[h]),
      ...(s.status ? [IUCN_STATUSES[s.status.code], isThreatened ? "threatened endangered species" : ""] : []),
      ...getSymbolRoles(s.id).map((r) => `national ${r.symbol.kind} of ${r.country.name}`),
      ...(profile.taxonomy?.map((t) => t.text) ?? []),
      ...(profile.medicinal ? ["medicinal plant"] : []), ...(s.endemic ? ["endemic"] : []), ...(s.rare ? ["rare"] : []),
    ],
    text: [s.note, s.endemic?.text ?? "", s.rare?.text ?? "", ...Object.values(profile).flat().map((item) => item.text)],
  };
});

const categoryItems: CatalogItem[] = categories.map((c) => {
  const has = unique(c.entries.map((e) => (e.speciesId ? "species" : e.href.includes("#wonder-") ? "wonders" : "symbols")));
  return {
    key: `category:${c.id}`, type: "category", title: c.name, label: "Category", href: `/categories/${c.id}`,
    summary: c.description, photoId: c.photoId,
    facets: {
      type: ["categories"], country: unique(c.entries.flatMap((e) => e.countryIds)),
      kind: [categoryKind[c.id] ?? "plants"], has: has.length ? has : ["nothing"],
    },
    names: [c.name],
    keywords: c.entries.flatMap((e) => [e.label, e.speciesId ? (getSpecies(e.speciesId)?.scientificName ?? "") : ""]),
    text: [c.description],
  };
});

const wonderCatalog: CatalogItem[] = wonders.map((w) => ({
  key: `wonder:${w.id}`, type: "wonder", title: w.name, label: "Natural wonder", href: `/countries/${w.countryId}#wonder-${w.id}`,
  summary: w.text, photoId: w.photoId,
  facets: { type: ["wonders"], country: [w.countryId], habitat: wonderHabitats[w.id] ?? [] },
  names: [w.name],
  keywords: [getCountryNames([w.countryId]), ...w.habitats, ...w.speciesIds.map((id) => getSpecies(id)?.name ?? "")],
  text: [w.text, ...w.highlights, ...w.threats],
}));

const storyItems: CatalogItem[] = stories.map((s) => ({
  key: `story:${s.id}`, type: "story", title: s.title, label: "Nature story", href: `/stories/${s.id}`,
  summary: s.excerpt, photoId: s.coverPhotoId,
  facets: { type: ["stories"], country: s.countryIds },
  names: [s.title],
  keywords: [s.topic, getCountryNames(s.countryIds), ...s.speciesIds.map((id) => getSpecies(id)?.name ?? "")],
  text: [s.excerpt, ...s.paragraphs.map((p) => p.text)],
}));

export const catalog: CatalogItem[] = [...countryItems, ...speciesItems, ...wonderCatalog, ...storyItems, ...categoryItems];

const byKey = new Map(catalog.map((item) => [item.key, item]));
export const getCatalogItem = (key: string) => byKey.get(key);
