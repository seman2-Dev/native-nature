/**
 * Name checks against recognised taxonomic databases. Only species listed here were checked.
 * The scientific name on the species record stays as the cited source wrote it; this file
 * records whether a database accepts it. "unresolved" means a check was tried and could not be completed.
 */
export interface TaxonomyCheck {
  speciesId: string;
  status: "accepted" | "synonym" | "unresolved";
  /** The name the database treats as current, when it differs from or confirms the record. */
  acceptedName?: string;
  referenceId?: string;
  checkedOn: string;
  note: string;
}

const on = "2026-12-07";

export const taxonomyChecks: TaxonomyCheck[] = [
  { speciesId: "hoolock-gibbon", status: "synonym", acceptedName: "Hoolock hoolock (Harlan, 1834)", referenceId: "gbif-hoolock", checkedOn: on, note: "GBIF lists Bunopithecus hoolock as a synonym. The record keeps the name Banglapedia uses." },
  { speciesId: "russells-viper", status: "synonym", acceptedName: "Daboia russelii (Shaw & Nodder, 1797)", referenceId: "reptile-db-russelii", checkedOn: on, note: "The Reptile Database lists Vipera russellii among synonyms, and gives Bangladesh in the range." },
  { speciesId: "spotted-deer", status: "synonym", acceptedName: "Axis axis (Erxleben, 1777)", referenceId: "mdd-axis", checkedOn: on, note: "The Mammal Diversity Database accepts Axis axis and lists Cervus axis as the original combination." },
  { speciesId: "hilsa", status: "accepted", acceptedName: "Tenualosa ilisha (Hamilton, 1822)", referenceId: "gbif-hilsa-accepted", checkedOn: on, note: "Accepted. GBIF lists Hilsa ilisha as a synonym." },
  { speciesId: "keora", status: "accepted", acceptedName: "Sonneratia apetala Banks", referenceId: "powo-sonneratia", checkedOn: on, note: "Accepted. Plants of the World Online lists Bangladesh among its native countries." },
  { speciesId: "white-water-lily", status: "accepted", acceptedName: "Nymphaea pubescens Willd.", referenceId: "powo-nymphaea", checkedOn: on, note: "Accepted. Plants of the World Online lists Bangladesh among its native countries." },
  { speciesId: "green-frog", status: "synonym", acceptedName: "Phrynoderma hexadactylum (Lesson, 1834)", referenceId: "asw-phrynoderma", checkedOn: on, note: "Amphibian Species of the World lists Bangladesh as a natural range and mentions that Bangladeshi frogs may be a different, cryptic species from the South Indian one." },
  { speciesId: "indian-bullfrog", status: "accepted", acceptedName: "Hoplobatrachus tigerinus (Daudin, 1802)", referenceId: "asw-hoplobatrachus", checkedOn: on, note: "Accepted. Bangladesh is listed as a natural range." },
  { speciesId: "sundari", status: "accepted", acceptedName: "Heritiera fomes", referenceId: "bfd-redlist-heritiera", checkedOn: on, note: "The Forest Department page gives the family as Malvaceae; the Herbarium volume used for the record places it in Sterculiaceae. Its national Red List entry reads NT, but the page does not say that is an IUCN category, so none is shown." },
  { speciesId: "rock-python", status: "unresolved", checkedOn: on, note: "Python molurus and Python bivittatus were split. The pages read do not say which one occurs in Bangladesh, so the name is kept as Banglapedia wrote it and needs a specialist check." },
  { speciesId: "goran", status: "unresolved", checkedOn: on, note: "The Plants of the World Online page for Ceriops could not be retrieved, so the status of Ceriops decandra was not checked." },
];

export const getTaxonomyCheck = (speciesId: string) => taxonomyChecks.find((c) => c.speciesId === speciesId);
