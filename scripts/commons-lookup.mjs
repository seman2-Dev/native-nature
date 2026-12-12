// Reads licence and creator details for Wikimedia Commons files from the official MediaWiki API (normal use,
// descriptive User-Agent, one request per batch). It only REPORTS. It never approves an image, writes to images.json,
// or downloads a file: you still open each file page, look at the picture and decide.
// Usage: node scripts/commons-lookup.mjs "File:Name one.jpg" "File:Name two.jpg" [--out=commons-candidates.json]
import { writeFile } from "node:fs/promises";

const API = process.env.COMMONS_API_OVERRIDE ?? "https://commons.wikimedia.org/w/api.php";
const titles = process.argv.slice(2).filter((a) => !a.startsWith("--")).map((t) => (t.startsWith("File:") ? t : `File:${t}`));
const out = process.argv.find((a) => a.startsWith("--out="))?.split("=")[1];
if (!titles.length) { console.error('Give at least one title, e.g. "File:Example.jpg".'); process.exit(2); }

const plain = (html) => String(html ?? "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, " ").trim();
// Licence families accepted for this project. Anything else (NC, ND, "fair use", unknown) is flagged, not used.
const ACCEPTED = [/^cc0/i, /^public domain/i, /^pd[- ]/i, /^cc[- ]by(?![- ](nc|nd))/i, /^cc[- ]by-sa/i];
const acceptable = (name) => ACCEPTED.some((re) => re.test(name ?? "")) && !/(^|[- ])(nc|nd)\b/i.test(name ?? "");

const found = [];
for (let i = 0; i < titles.length; i += 20) {
  const batch = titles.slice(i, i + 20);
  const url = `${API}?${new URLSearchParams({ action: "query", format: "json", redirects: "1", titles: batch.join("|"), prop: "imageinfo|categories", iiprop: "url|size|mime|extmetadata", iiextmetadatafilter: "Artist|Credit|LicenseShortName|LicenseUrl|ImageDescription|Attribution|AttributionRequired|DateTimeOriginal", cllimit: "max", clshow: "!hidden" })}`;
  const res = await fetch(url, { headers: { "user-agent": "NativeNature-image-research/1.0 (portfolio project; manual review)" }, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) { console.error(`HTTP ${res.status} for ${batch.join(", ")}`); process.exitCode = 1; continue; }
  const data = await res.json();
  for (const page of Object.values(data.query?.pages ?? {})) {
    const info = page.imageinfo?.[0];
    if (!info) { found.push({ title: page.title, status: "not-found-or-no-file" }); continue; }
    const m = info.extmetadata ?? {};
    const license = m.LicenseShortName?.value ?? "";
    found.push({
      title: page.title, pageUrl: info.descriptionurl, originalUrl: info.url, mime: info.mime, width: info.width, height: info.height, bytes: info.size,
      creator: plain(m.Artist?.value), credit: plain(m.Credit?.value), license, licenseUrl: m.LicenseUrl?.value ?? "",
      attributionRequired: m.AttributionRequired?.value ?? "", description: plain(m.ImageDescription?.value).slice(0, 300), date: plain(m.DateTimeOriginal?.value),
      categories: (page.categories ?? []).map((c) => c.title.replace(/^Category:/, "")),
      licenseAcceptable: acceptable(license), verification: "needs-review",
      reviewNote: "Open pageUrl, look at the picture, confirm species and country before approving.",
    });
  }
}
for (const f of found) console.log(f.status ?? `${f.licenseAcceptable ? "licence ok " : "CHECK LICENCE"}  ${f.title}  ${f.license || "(no licence found)"}  by ${f.creator || "(unknown)"}  ${f.width}x${f.height}`);
if (out) { await writeFile(out, `${JSON.stringify(found, null, 2)}\n`); console.log(`Wrote ${out}`); }
