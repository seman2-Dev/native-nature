/**
 * DEMO DATA ONLY. Nothing here describes a real species.
 * Used by the /design-system preview; ESLint blocks imports from anywhere else.
 * Names are deliberately not Latin-like so they cannot be mistaken for real taxa.
 */
import type { IucnStatus } from "@/types/conservation";

export const DEMO_LABEL = "Demo data";

export const demoSpecies = [
  { name: "Demo flower", status: "LC" },
  { name: "Demo tree", status: "VU" },
  { name: "Demo bird", status: "EN" },
  { name: "Demo species with a much longer common name", status: "CR" },
].map((s) => ({ ...s, status: s.status as IucnStatus, scientificName: "Demo scientific name", origin: "Demo country" }));

export const demoTiles = [
  { title: "Demo forests", color: "leaf" },
  { title: "Demo fruits", color: "sun" },
  { title: "Demo birds", color: "coral" },
  { title: "Demo flowers", color: "blossom" },
] as const;
