// Writes DATA_AUDIT.md from the datasets, so the audit cannot drift from the site.
import { readFile, writeFile } from "node:fs/promises";
import { countries } from "../src/data/countries.ts";
import { habitatLabels, speciesHabitats, wonderHabitats } from "../src/data/habitats.ts";
import { references } from "../src/data/references.ts";
import { speciesProfiles } from "../src/data/species-profiles.ts";
import { species } from "../src/data/species.ts";
import { stories } from "../src/data/stories.ts";
import { wonders } from "../src/data/wonders.ts";

const grade = { primary: "Primary", institution: "Institution", secondary: "Secondary" };
const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${"---|".repeat(head.length)}`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
const notes = await readFile("scripts/audit-notes.md", "utf8");

await writeFile("DATA_AUDIT.md", `${notes}
## National symbols

${table(["Country", "Kind", "Name", "Scientific name", "Basis", "Source ID"], countries.flatMap((c) => c.symbols.map((s) => [c.name, s.kind, s.name, s.scientificName ?? "not given", s.basis, s.referenceId])))}

## Species

${table(["Name", "Scientific name", "Recorded in", "Native confirmed", "IUCN category", "Source IDs"], species.map((s) => [s.name, s.scientificName ?? "not given", s.recordedIn.join(", "), s.native ? "yes" : "no", s.status ? `${s.status.code} (${s.status.assessed}, ${s.status.referenceId})` : "not confirmed", s.referenceIds.join(", ")]))}

## Species page details

${table(["Species", "Field", "Statement", "Source ID"], Object.entries(speciesProfiles).flatMap(([id, profile]) => Object.entries(profile).flatMap(([field, items]) => items.map((i) => [species.find((s) => s.id === id)?.name ?? id, field, i.text, i.referenceId]))))}

## Country introductions

${table(["Country", "Statement", "Source ID"], countries.map((c) => [c.name, c.intro.text, c.intro.referenceId]))}

## Natural wonders and stories

${table(["Record", "Source IDs"], [...wonders.map((w) => [w.name, w.referenceId]), ...stories.map((s) => [s.title, [...new Set(s.paragraphs.map((p) => p.referenceId))].join(", ")])])}

Categories are derived from the records above and hold no separate facts.

## Endemic and rare

${table(["Species", "Claim", "Statement", "Source ID"], species.flatMap((s) => [["endemic", s.endemic], ["rare", s.rare]].filter(([, v]) => v).map(([k, v]) => [s.name, k, v.text, v.referenceId])))}

## Records without a photograph

${[...species.filter((s) => !s.photoId).map((s) => s.name), ...wonders.filter((w) => !w.photoId).map((w) => w.name)].join(", ")}.

## Habitat filter tags

A record is tagged only when the cited text names the habitat. Untagged records are left out of habitat filtering.

${table(["Record", "Habitat tags", "Source IDs behind the record"], [
  ...Object.entries(speciesHabitats).map(([id, tags]) => { const s = species.find((x) => x.id === id); return [s.name, tags.map((t) => habitatLabels[t]).join(", "), [...new Set([...s.referenceIds, ...(speciesProfiles[id]?.habitat ?? []).map((h) => h.referenceId)])].join(", ")]; }),
  ...Object.entries(wonderHabitats).map(([id, tags]) => { const w = wonders.find((x) => x.id === id); return [w.name, tags.map((t) => habitatLabels[t]).join(", "), w.referenceId]; }),
])}

## References

${table(["ID", "Grade", "Publisher", "Title", "URL", "Read on"], references.map((r) => [r.id, grade[r.level], r.publisher, r.title, r.url, r.accessedAt]))}
`);
