import type { IucnStatus } from "./conservation";

export interface Reference {
  id: string;
  title: string;
  publisher: string;
  url: string;
  /** primary: IUCN, UNESCO or government. institution: scholarly body or museum. secondary: news or encyclopedia. */
  level: "primary" | "institution" | "secondary";
  accessedAt: string;
}

export type SpeciesGroup = "tree" | "flower" | "fruit" | "plant" | "bird" | "wildlife" | "reptile" | "amphibian" | "fish" | "invertebrate";

export interface Species {
  id: string;
  name: string;
  /** Left out when no cited source gives it. */
  scientificName?: string;
  group: SpeciesGroup;
  /** Countries the sources place it in. This alone does not mean native. */
  recordedIn: string[];
  /** True only when a cited source says it is native or found nowhere else. */
  native: boolean;
  note: string;
  /** Present only when IUCN, or an institution reporting IUCN, was read. */
  status?: { code: IucnStatus; assessed: number; referenceId: string };
  referenceIds: string[];
  photoId?: string;
  /** Set only when a source says it is found nowhere else; the text says where. */
  endemic?: Cited;
  /** Set only when a source describes the species as rare. */
  rare?: Cited;
}

export interface Cited {
  text: string;
  referenceId: string;
}

/** Everything optional: a section appears only when a source was read for it. */
export interface SpeciesProfile {
  localNames?: Cited[];
  taxonomy?: (Cited & { rank: string })[];
  habitat?: Cited[];
  distribution?: Cited[];
  importance?: Cited[];
  uses?: Cited[];
  threats?: Cited[];
  conservation?: Cited[];
  physical?: Cited[];
  diet?: Cited[];
  reproduction?: Cited[];
  facts?: Cited[];
  /** Documented medicinal use. Reported use, not advice. */
  medicinal?: Cited[];
  /** Planting or cultivation reported by a source. Separate from native status. */
  cultivation?: Cited[];
}

export interface NationalSymbol {
  kind: "flower" | "fruit" | "tree" | "animal" | "bird" | "fish" | "aquatic animal";
  name: string;
  scientificName?: string;
  /** official: law or government page. reference: scholarly institution. unverified: secondary source only. */
  basis: "official" | "reference" | "unverified";
  referenceId: string;
  /** Links the symbol to a species record, when there is one. */
  speciesId?: string;
}

export interface Country {
  id: string;
  name: string;
  isoNumeric: string;
  symbols: NationalSymbol[];
  symbolNote?: string;
  intro: Cited;
  heroPhotoId: string;
}

export interface Wonder {
  id: string;
  name: string;
  countryId: string;
  text: string;
  referenceId: string;
  photoId?: string;
  /** Shown on the homepage. */
  featured?: boolean;
  habitats: string[];
  highlights: string[];
  threats: string[];
  speciesIds: string[];
}

export interface Story {
  id: string;
  title: string;
  topic: string;
  excerpt: string;
  paragraphs: Cited[];
  countryIds: string[];
  speciesIds: string[];
  coverPhotoId: string;
  photoIds: string[];
}
