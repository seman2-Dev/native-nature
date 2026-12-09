import { countries } from "./countries";
import { imageIdFor } from "./images";
import { speciesProfiles } from "./species-profiles";
import { species } from "./species";
import { wonders } from "./wonders";
import type { Species, SpeciesGroup } from "@/types/content";

export interface CategoryItem {
  key: string;
  label: string;
  href: string;
  countryIds: string[];
  speciesId?: string;
}

const speciesItem = (s: Species): CategoryItem => ({ key: s.id, label: s.name, href: `/species/${s.id}`, countryIds: s.recordedIn, speciesId: s.id });
const groups = (...wanted: SpeciesGroup[]) => species.filter((s) => wanted.includes(s.group)).map(speciesItem);

const nationalFlowers: CategoryItem[] = countries.flatMap((c) =>
  c.symbols
    .filter((s) => s.kind === "flower" && s.basis !== "unverified")
    .map((s) => ({ key: `${c.id}-${s.name}`, label: `${s.name} (${c.name})`, href: s.speciesId ? `/species/${s.speciesId}` : `/countries/${c.id}#symbols`, countryIds: [c.id], speciesId: s.speciesId })),
);
const wonderItem = (w: (typeof wonders)[number]): CategoryItem => ({ key: w.id, label: w.name, href: `/countries/${w.countryId}#wonder-${w.id}`, countryIds: [w.countryId] });

type Color = "leaf" | "sun" | "coral" | "blossom";
const category = (id: string, name: string, color: Color, photoId: string | undefined, description: string, entries: CategoryItem[]) => ({ id, name, color, photoId: photoId ?? imageIdFor(`category:${id}`), description, entries });

/** Entries are derived from the datasets. An empty list means nothing is verified yet. */
export const categories = [
  category("national-flowers", "National flowers", "blossom", "rafflesia", "National flowers confirmed by an official or scholarly source. A national flower is not necessarily native.", nationalFlowers),
  category("flowers", "Flowers", "coral", "water-lilies", "Flowering plants in this collection. Each page says whether native status is confirmed.", groups("flower")),
  category("plants", "Plants", "leaf", "sundari-trees", "All flowers, trees, fruit plants and other plants in this collection.", groups("flower", "tree", "fruit", "plant")),
  category("trees", "Trees", "leaf", "yakushima", "Trees in this collection, from mangroves to cedars.", groups("tree")),
  category("fruits", "Fruits", "sun", "jackfruit", "Fruits in this collection.", groups("fruit")),
  category("wildlife", "Wildlife", "sun", "bengal-tiger", "Mammals, reptiles, amphibians, fish and other animals, apart from birds.", groups("wildlife", "reptile", "amphibian", "fish", "invertebrate")),
  category("birds", "Birds", "blossom", "magpie-robin", "Birds in this collection.", groups("bird")),
  category("endangered-species", "Endangered species", "coral", "penguins", "Only species with a confirmed threatened IUCN category.", species.filter((s) => s.status && ["CR", "EN", "VU"].includes(s.status.code)).map(speciesItem)),
  category("medicinal-plants", "Medicinal plants", "leaf", undefined, "Plants with a documented medicinal use. This records what sources report and is not medical advice.", species.filter((s) => speciesProfiles[s.id]?.medicinal).map(speciesItem)),
  category("rare-plants", "Rare plants", "sun", undefined, "Plants a source describes as rare.", species.filter((s) => s.rare && ["tree", "flower", "fruit", "plant"].includes(s.group)).map(speciesItem)),
  category("natural-ecosystems", "Natural ecosystems", "leaf", "western-ghats", "Habitats named by the sources for the places in this collection.", wonders.flatMap((w) => w.habitats.map((h) => ({ ...wonderItem(w), key: `${w.id}-${h}`, label: `${h}, ${w.name}` })))),
  category("natural-wonders", "Natural wonders", "coral", "blue-mountains", "Protected places with a sourced description.", wonders.map(wonderItem)),
];
