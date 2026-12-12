// Builds IMAGE_REVIEW_GALLERY.html: every image record with its photo (if a local file exists), expected subject, source,
// licence and an empty review box. Open it in a browser and look at each picture. It claims nothing: a record with no
// file shows "no local file", and the review boxes start unchecked. Usage: node scripts/image-gallery.mjs
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";

const records = JSON.parse(await readFile("src/data/images.json", "utf8"));
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const withFile = records.filter((r) => existsSync(`public${r.localPath}`));
const cards = records.map((r) => {
  const has = existsSync(`public${r.localPath}`);
  return `<article><div class="ph">${has ? `<img src="public${esc(r.localPath)}" alt="${esc(r.alt)}" loading="lazy">` : "<p>no local file</p>"}</div>
<h2>${esc(r.subject)} <small>${esc(r.id)}</small></h2>
<p>${esc(r.country)} / ${esc(r.category)} · used by ${esc((r.relatedContentIds ?? []).join(", ") || "nothing yet")}</p>
<p>Source: <a href="${esc(r.sourceUrl)}" rel="noopener noreferrer">${esc(r.sourceUrl)}</a><br>Creator: ${esc(r.credit)} · Licence: <a href="${esc(r.licenseUrl)}" rel="noopener noreferrer">${esc(r.license)}</a></p>
<p>Recorded status: <b>${esc(r.verification)}</b>, download: ${esc(r.downloadStatus)}</p>
<label><input type="checkbox"> subject is correct</label> <label><input type="checkbox"> species/place match</label> <label><input type="checkbox"> sharp enough</label> <label><input type="checkbox"> licence read</label></article>`;
}).join("\n");
await writeFile("IMAGE_REVIEW_GALLERY.html", `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NativeNature image review</title>
<style>body{font:15px system-ui;margin:1rem;max-width:1400px}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:1rem}article{border:1px solid #bbb;border-radius:8px;padding:.7rem}.ph{aspect-ratio:4/3;background:#eee;display:grid;place-items:center;overflow:hidden}.ph img{width:100%;height:100%;object-fit:cover}h2{font-size:1rem}small{color:#666;font-weight:400}label{display:block;font-size:.85rem}</style>
<h1>NativeNature image review</h1><p>${records.length} records, ${withFile.length} with a local file. The boxes are for you; nothing here is saved or approved. Record your decision in IMAGE_MANIFEST.csv (verification = verified-by-user) and run <code>npm run images:import</code>.</p><main>
${cards}
</main></html>
`);
console.log(`IMAGE_REVIEW_GALLERY.html: ${records.length} records, ${withFile.length} with a local file`);
