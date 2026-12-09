// Reads IMAGE_MANIFEST.csv (edited by hand) and merges it into src/data/images.json.
// Only the columns listed in EDITABLE can change an existing record. New ids create new records.
// Nothing is uploaded and no key is read: the ImgBB address is pasted by the user.
import { readFile, writeFile } from "node:fs/promises";

const EDITABLE = ["country", "category", "subject", "filename", "localPath", "src", "alt", "caption", "credit", "originalUrl", "sourceUrl", "license", "licenseUrl", "attribution", "section", "note", "imgbbUrl", "verification", "verificationNote", "verifiedOn", "relatedContentIds"];
const VERIFICATION = ["not-checked", "source-page-checked", "verified-by-user"];

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (ch === '"') quoted = false; else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((c) => c.trim()));
}

const records = JSON.parse(await readFile("src/data/images.json", "utf8"));
const [header, ...rows] = parseCsv(await readFile("IMAGE_MANIFEST.csv", "utf8"));
const problems = [];
let changed = 0, added = 0;

for (const cells of rows) {
  const row = Object.fromEntries(header.map((h, i) => [h, (cells[i] ?? "").trim()]));
  if (!row.id) { problems.push("A row has no id."); continue; }
  let record = records.find((r) => r.id === row.id);
  if (!record) {
    record = { id: row.id, originalUrlSeenOnPage: false, downloadStatus: "not-downloaded", downloadError: "", imgbbUrl: "", relatedContentIds: [] };
    records.push(record);
    added++;
  }
  for (const column of EDITABLE) {
    if (!(column in row)) continue;
    const value = column === "relatedContentIds" ? row[column].split(/[;|]/).map((s) => s.trim()).filter(Boolean) : row[column];
    if (JSON.stringify(record[column] ?? (column === "relatedContentIds" ? [] : "")) !== JSON.stringify(value)) { record[column] = value; changed++; }
  }
  if (record.imgbbUrl && !/^https:\/\//.test(record.imgbbUrl)) problems.push(`${row.id}: imgbbUrl must start with https://`);
  if (record.imgbbUrl && !record.imgbbUrl.includes("ibb.co")) problems.push(`${row.id}: imgbbUrl does not look like an ImgBB address (expected ibb.co). Check it.`);
  if (record.imgbbUrl) for (const need of ["alt", "credit", "license", "sourceUrl"]) if (!record[need]) problems.push(`${row.id}: ${need} is required when a hosted URL is set.`);
  if (!VERIFICATION.includes(record.verification ?? "not-checked")) problems.push(`${row.id}: verification must be one of ${VERIFICATION.join(", ")}.`);
}

if (problems.length) { console.error(`Not saved. Fix these first:\n- ${problems.join("\n- ")}`); process.exit(1); }
await writeFile("src/data/images.json", `${JSON.stringify(records, null, 2)}\n`);
console.log(`Saved: ${changed} field changes, ${added} new records. Now run: npm run images:manifest`);
