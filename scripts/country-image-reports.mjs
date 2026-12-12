// Per-country and global image status reports, computed from the datasets and images.json. No network.
// Run: node scripts/country-image-reports.mjs   (writes claude/image-reports/*.md)
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { countries } from "../src/data/countries.ts";
import { species } from "../src/data/species.ts";
import { wonders } from "../src/data/wonders.ts";

const images = JSON.parse(await readFile("src/data/images.json", "utf8"));
const cands = (await readFile("claude/image-candidates.csv","utf8")).trim().split("\n").slice(1).map((l)=>l.split(","));
const candCount = (cid) => cands.filter((r)=>r[1]===cid).length;
const byId = new Map(images.map((i) => [i.id, i]));
const hasFile = (i) => i && existsSync(`public${i.localPath}`) && i.downloadStatus === "downloaded";
const state = (id) => { const i = byId.get(id); return !i ? "no record" : hasFile(i) ? "downloaded" : i.imgbbUrl ? "hosted" : "no file"; };
await mkdir("claude/image-reports", { recursive: true });

const rows = [];
for (const c of countries) {
  const sp = species.filter((s) => s.recordedIn.includes(c.id));
  const wd = wonders.filter((w) => w.countryId === c.id);
  const recs = images.filter((i) => i.country === c.id);
  const withRecord = sp.filter((s) => s.photoId && byId.has(s.photoId));
  const stats = { species: sp.length, withRecord: withRecord.length, records: recs.length, checked: recs.filter((i) => ["source-page-checked", "verified-by-user"].includes(i.verification)).length, downloaded: recs.filter(hasFile).length, visually: recs.filter((i) => i.verification === "verified-by-user").length, hosted: recs.filter((i) => i.imgbbUrl).length, wonders: wd.length, wondersWithRecord: wd.filter((w) => w.photoId && byId.has(w.photoId)).length };
  stats.cands = candCount(c.id); rows.push([c.name, stats]);
  const missing = sp.filter((s) => !(s.photoId && byId.has(s.photoId)));
  await writeFile(`claude/image-reports/${c.id}.md`, `# ${c.name}: image status (generated)

| Measure | Count |
|---|---:|
| Species recorded in ${c.name} | ${stats.species} |
| Species with an image record | ${stats.withRecord} |
| Existing image records (country folder) | ${stats.records} |
| Source page checked (Phase 6.1) | ${stats.checked} |
| Candidate leads discovered (titles only, claude/image-candidates.csv) | ${candCount(c.id)} |
| Candidates opened and licence read | 0 |
| New photographs downloaded | 0 |
| Files on disk | ${stats.downloaded} |
| Visually verified (by a person who looked) | ${stats.visually} |
| Licence-approved and integrated as local files | 0 |
| Awaiting manual ImgBB upload | 0 (no file exists to upload) |
| Hosted ImgBB URLs | ${stats.hosted} |
| Natural wonders / with image record | ${stats.wonders} / ${stats.wondersWithRecord} |
| Placeholders still shown (species) | ${stats.species - stats.withRecord} |

Network failures: Commons/upload.wikimedia.org, Pexels, GBIF, iNaturalist, ImgBB returned HTTP 403 from the session proxy; WebFetch could not open Commons file pages ("url_not_found") and en.wikipedia.org pages return article text without file licence data. Status: BLOCKED for acquisition.

## Existing image records
${recs.map((i) => `- \`${i.id}\` (${i.category}, ${i.subject}): source ${i.verification}, ${state(i.id)}`).join("\n") || "- none"}

## Species without an image record (placeholder shown)
${missing.map((s) => `- ${s.name}${s.scientificName ? ` (*${s.scientificName}*)` : ""}`).join("\n") || "- none"}
`);
}
const tot = (k) => rows.reduce((n, [, s]) => n + s[k], 0);
await writeFile("claude/image-reports/GLOBAL.md", `# Global image status (generated)

| Country | Species | With record | Records | Source checked | Candidate leads | On disk | Visually verified | Hosted |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
${rows.map(([n, s]) => `| ${n} | ${s.species} | ${s.withRecord} | ${s.records} | ${s.checked} | ${s.cands} | ${s.downloaded} | ${s.visually} | ${s.hosted} |`).join("\n")}
| **All** | ${tot("species")} | ${tot("withRecord")} | ${tot("records")} | ${tot("checked")} | ${tot("cands")} | ${tot("downloaded")} | ${tot("visually")} | ${tot("hosted")} |

Species rows can overlap between countries, so the "Species" total can exceed the number of distinct species (73). Not complete: **no country is complete**. Nothing was downloaded or visually inspected because no image host could be reached.
`);
console.log("reports written for", rows.length, "countries");
