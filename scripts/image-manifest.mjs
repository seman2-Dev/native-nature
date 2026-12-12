// Writes IMAGE_MANIFEST.csv and IMAGES.md from src/data/images.json.
import { readFile, writeFile } from "node:fs/promises";
const text = async (file) => readFile(`src/data/${file}`, "utf8");
const used = new Set((await Promise.all(["species.ts", "wonders.ts", "countries.ts", "stories.ts", "categories.ts"].map(text))).flatMap((t) => [...t.matchAll(/photoid: "([^"]+)"/gi)].map((m) => m[1])));
// Species records are one per line in species.ts.
const species = (await text("species.ts")).split("\n").filter((l) => /^\s*\{ id: "[^"]+", name: "[^"]+"/.test(l) && l.includes("group:"))
  .map((l) => ({ name: l.match(/name: "([^"]+)"/)[1], photoId: l.match(/photoId: "([^"]+)"/)?.[1] }));
const images = JSON.parse(await readFile("src/data/images.json", "utf8"));
const columns = ["id", "country", "category", "subject", "filename", "localPath", "src", "alt", "credit", "originalUrl", "originalUrlSeenOnPage", "sourceUrl", "license", "licenseUrl", "attribution", "section", "note", "downloadStatus", "downloadError", "imgbbUrl", "relatedContentIds", "verification", "verificationNote", "verifiedOn"];
const cell = (value) => `"${(Array.isArray(value) ? value.join("; ") : String(value ?? "")).replaceAll('"', '""')}"`;
await writeFile("IMAGE_MANIFEST.csv", `${[columns.join(","), ...images.map((i) => columns.map((c) => cell(i[c])).join(","))].join("\n")}\n`);

const countries = [...new Set(images.map((i) => i.country))];
const done = images.filter((i) => i.downloadStatus === "downloaded");
const failed = images.filter((i) => i.downloadStatus !== "downloaded");
const table = (rows) => ["| ID | Local path | Creator | Source page |", "|---|---|---|---|", ...rows.map((i) => `| ${i.id} | public${i.localPath} | ${i.credit} | ${i.sourceUrl} |`)].join("\n");

await writeFile("IMAGES.md", `# Image collection

${images.length} photos selected. ${done.length} downloaded, ${failed.length} not downloaded.
Licence for all: Pexels License (https://www.pexels.com/license/). Attribution is not required.
Not allowed: showing identifiable people badly, selling unaltered copies, implying endorsement,
redistributing on stock or wallpaper sites, using a photo in a trademark.

**Nobody has looked at these photos yet.** They were chosen from their page descriptions and some
source pages were reopened (see "Verification" below). Check each one before publishing.

## How to add or replace a photo (no API, no key, nothing uploaded for you)

1. **Choose a photograph.** Prefer a photo whose own page names the species (a scientific name is best) and the place.
   Reject photos whose tags disagree with the title, photos of captive animals when you mean wild range (or say so in the caption), and anything without a licence you can read.
2. **Check it shows the right subject.** Open the photo and compare it with a reliable description of the species (the species page here lists sources). If you cannot tell, do not attach it; the placeholder is the honest result.
3. **Download it** from the source page (the file the page offers, not a screenshot).
4. **Put it in \`public/images/\`**, in the folder for what it illustrates: \`species/\`, \`countries/<country>/\`, \`wonders/\`, \`categories/\`, \`stories/\` or \`shared/\`. Use a descriptive name in lower case with hyphens, for example \`hilsa-tenualosa-ilisha-padma-river.jpg\`. Keep the original file elsewhere.
5. **Upload it to your own ImgBB account in your browser.** Copy the direct image link (it looks like \`https://i.ibb.co/...\`). Never paste an API key anywhere in this project.
6. **Fill in a row in \`IMAGE_MANIFEST.csv\`.** Copy an existing row, give it a new unique \`id\`, and set:
   - \`relatedContentIds\`: what it illustrates, separated by semicolons, for example \`species:hilsa\` or \`species:hilsa; category:wildlife\`. Keys are \`species:\`, \`country:\`, \`wonder:\`, \`story:\`, \`category:\` or \`shared:\` followed by the id used in the site's address.
   - \`imgbbUrl\`: the hosted link. Existing links are never changed unless you edit that cell.
   - \`alt\`: what the photo shows, for someone who cannot see it. \`caption\`: the visible caption, including the place if the source says it.
   - \`credit\`, \`license\`, \`licenseUrl\`, \`sourceUrl\`: copied from the photo's page. If you cannot find a licence, leave \`imgbbUrl\` empty.
   - \`verification\`: \`not-checked\`, \`source-page-checked\` or \`verified-by-user\` (use the last only when you have looked at the photo and confirmed the subject).
7. **Apply it.** Run \`npm run images:import\` (it checks the rows and refuses to save when something is missing), then \`npm run images:manifest\` and \`npm run images:report\`.
8. **Test it in the app.** Run \`npm run build && npm run start\`, open the species page, and check the photo, its caption and credit, the alt text (use the browser's inspector), and the search and category cards. Then run \`npm run test:e2e\`. If the photo fails to load the page falls back to the labelled placeholder.

A species picks up a photo from its own row when that row has \`species:<id>\` in \`relatedContentIds\` and a hosted URL (or a downloaded file). You do not need to edit any code.

## Local download script (Ubuntu), optional

\`\`\`bash
bash scripts/download-images.sh      # add --force to fetch again
\`\`\`

## Files

- \`IMAGE_MANIFEST.csv\`: the table you maintain. \`src/data/images.json\` is the stored copy; \`npm run images:import\` writes the CSV into it.
- \`IMAGE_STATUS_SPECIES.csv\` and \`claude/phase-7-species-image-report.md\`: one row per species, generated by \`npm run images:report\`.

## By country

| Country | Selected | Downloaded | Subjects |
|---|---|---|---|
${countries.map((c) => { const mine = images.filter((i) => i.country === c); return `| ${c} | ${mine.length} | ${mine.filter((i) => i.downloadStatus === "downloaded").length} | ${mine.map((i) => i.subject).join(", ")} |`; }).join("\n")}

## Downloaded

${done.length ? table(done) : "None."}

## Not downloaded

${failed.length ? table(failed) : "None."}

${failed.length ? `Reason: ${[...new Set(failed.map((i) => i.downloadError))].join(" ")}` : ""}

\`ENOTFOUND\` means the machine that ran the script could not resolve the image host.

## Folders

Photos are filed under \`public/images/countries/<country>/<type>/\`. The \`species\`, \`categories\`,
\`stories\`, \`wonders\` and \`shared\` folders are reserved and empty: no photo has been filed there.

## Records still without a photo

Many species, some natural wonders and two stories have no photo and show a labelled placeholder.
The list is in \`DATA_AUDIT.md\`. Add one only when it shows that exact species or place and its
licence is verified: add a record to \`src/data/images.json\`, then set \`photoId\` on the data record.

## Phase 6.1 review

Source pages checked: ${images.filter((i) => i.verification === "source-page-checked").length} of ${images.length} (title, place, creator and licence label compared with our record). Every page checked still showed the Pexels licence and the same creator. The other ${images.filter((i) => i.verification !== "source-page-checked").length} pages were not reopened. No file has been downloaded, so nothing here has been looked at as a picture, and no photo has been judged "correct" from its pixels.

Not used by any record: ${images.filter((i) => !used.has(i.id)).map((i) => i.id).join(", ")}.

Records to treat with care:

${images.filter((i) => i.verification === "source-page-checked" && /Weak|Unused|not captioned|Not a wild|only|tags conflict/i.test(i.verificationNote)).map((i) => `- **${i.id}**: ${i.verificationNote}`).join("\n")}

Missing credit, licence, licence URL, source URL or alt text: ${images.filter((i) => !i.credit || !i.license || !i.licenseUrl || !i.sourceUrl || !i.alt).map((i) => i.id).join(", ") || "none"}.
Source pages that did not load: none of the ${images.filter((i) => i.verification === "source-page-checked").length} opened.

Species without a photo (${species.filter((s) => !s.photoId).length} of ${species.length}) show a labelled placeholder; nothing unrelated has been attached to fill the gap:
${species.filter((s) => !s.photoId).map((s) => s.name).join(", ")}.

## Caveats

${images.filter((i) => i.note).map((i) => `- **${i.id}**: ${i.note}`).join("\n")}

${images.filter((i) => !i.originalUrlSeenOnPage).length} of the original file URLs follow Pexels' standard file address and were not
shown on the page that was read. The download script checks each one.

## ImgBB later

Paste each ImgBB address into \`imgbbUrl\` in \`src/data/images.json\`. It then replaces the other
sources everywhere. Run \`npm run images:manifest\` afterwards.

## Phase 8: acquisition status and manual upload

No photograph file exists yet: the environment that built this project could not reach any image host, so nothing was downloaded and nothing was verified by eye. \`npm run images:download\` (run on a machine with internet access) fetches only records whose source page was checked; options: \`--country=\`, \`--category=\`, \`--dry-run\`, \`--force\` (keeps the old file as \`.previous\`), \`--include-unchecked\`. It rejects HTML pages, truncated files and tiny images, never overwrites silently and warns about duplicate content.

Upload by hand with \`IMGBB_UPLOAD_GUIDE.md\` and \`IMGBB_UPLOAD_MANIFEST.csv\` (regenerate with \`npm run images:imgbb\`). Reports: \`claude/phase-8-image-acquisition-report.md\`, \`-licensing-report.md\`, \`-verification-report.md\`. Unverified search leads for Wikimedia Commons files are in \`claude/phase-8-candidate-leads.md\`; they are not in any manifest.
`);
console.log(`manifest: ${done.length} downloaded, ${failed.length} not downloaded`);
