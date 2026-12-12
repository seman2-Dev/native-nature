import { countries } from "@/data/countries";
import { species } from "@/data/species";
import type { Country, Species } from "@/types/content";

export const getSpeciesByCountry = (countryId: string): Species[] => species.filter((s) => s.recordedIn.includes(countryId));

export const getCountryNames = (ids: string[]): string =>
  ids.map((id) => countries.find((c) => c.id === id)?.name ?? id).join(", ");

/** Distinct organisms recorded for a country here. Not a biodiversity statistic. */
export function countEntries(country: Country): number {
  const names = [...country.symbols, ...getSpeciesByCountry(country.id)].map((s) => s.scientificName ?? s.name);
  return new Set(names).size;
}

const order = { CR: 0, EN: 1, VU: 2 } as const;
const rank = (s: Species) => order[s.status?.code as keyof typeof order] ?? 9;

/** Species with a confirmed threatened category. */
export const getThreatened = (): Species[] => species.filter((s) => rank(s) < 9).sort((a, b) => rank(a) - rank(b));

/** Species of conservation interest whose IUCN category was not confirmed. */
export const getAwaitingStatus = (): Species[] =>
  species.filter((s) => !s.status && ["sundari", "ganges-river-dolphin", "amami-rabbit", "wollemi-pine", "golden-lion-tamarin"].includes(s.id));

/** First few names, with a count of the rest. */
export const summarise = (names: string[], limit = 5): string[] =>
  names.length > limit + 1 ? [...names.slice(0, limit), `and ${names.length - limit} more`] : names;

export const getCountry = (id: string) => countries.find((c) => c.id === id);
export const getSpecies = (id: string) => species.find((s) => s.id === id);

/** Shares a country or a group; closest matches first. */
export function getRelatedSpecies(current: Species, limit = 3): Species[] {
  const score = (s: Species) => s.recordedIn.filter((c) => current.recordedIn.includes(c)).length * 2 + (s.group === current.group ? 1 : 0);
  return species.filter((s) => s.id !== current.id && score(s) > 0).sort((a, b) => score(b) - score(a)).slice(0, limit);
}

export const getSymbolRoles = (speciesId: string) =>
  countries.flatMap((c) => c.symbols.filter((s) => s.speciesId === speciesId).map((symbol) => ({ country: c, symbol })));
