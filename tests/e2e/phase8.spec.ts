import { execFile } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { promisify } from "node:util";
import { join } from "node:path";
import sharp from "sharp";
import { expect, test } from "./fixtures";
import images from "../../src/data/images.json" with { type: "json" };

/** Phase 8: ImgBB hand-upload manifest and the download script's safety rules. No network, no ImgBB API. */

function parseCsv(text: string) {
  const rows: string[][] = [];
  let row: string[] = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (quoted) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c; }
    else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
    else cell += c;
  }
  return rows;
}

test.describe("ImgBB upload manifest", () => {
  const [header, ...rows] = parseCsv(readFileSync("IMGBB_UPLOAD_MANIFEST.csv", "utf8"));
  test("has the agreed columns, in order", () => {
    expect(header).toEqual(["image_id", "country", "category", "subject", "filename", "local_path", "source_url", "creator", "license", "license_url", "imgbb_url", "upload_status"]);
  });
  test("lists every image record once, Bangladesh first, and no hosted URL has been invented", () => {
    expect(rows.length).toBe(images.length);
    expect(new Set(rows.map((r) => r[0])).size).toBe(images.length);
    expect(rows[0]![1]).toBe("bangladesh");
    for (const r of rows) {
      expect(r[10], `${r[0]} imgbb_url`).toBe("");
      expect(r[6], `${r[0]} source`).toMatch(/^https:\/\//);
    }
  });
  test("a row is only ready to upload when its file really exists", () => {
    for (const r of rows) {
      const exists = existsSync(`public${r[5]}`);
      expect(r[11] === "ready-to-upload", `${r[0]}`).toBe(exists);
      if (!exists) expect(r[11]).toBe("not-ready-no-local-file");
    }
  });
  test("no photograph file is present for a record that failed to download, and no stray image sits in the folders", () => {
    const onDisk: string[] = [];
    const walk = (dir: string) => readdirSync(dir).forEach((f) => { const p = join(dir, f); if (statSync(p).isDirectory()) walk(p);
      else if (/\.(jpe?g|png|webp)$/i.test(f)) onDisk.push(p.replace(/^public/, "")); });
    walk("public/images");
    const known = new Set(images.map((i) => i.localPath));
    for (const file of onDisk) expect(known.has(file), `${file} has no record`).toBe(true);
  });
  test("the guide never claims files are ready when none are, and mentions no API key", () => {
    const guide = readFileSync("IMGBB_UPLOAD_GUIDE.md", "utf8");
    expect(guide).toContain("0 have a local file");
    expect(guide).not.toMatch(/api[_ -]?key\s*[:=]/i);
    expect(readFileSync("package.json", "utf8")).not.toMatch(/imgbb\.com\/1\/upload/);
  });
});

test.describe("download script safety (local test server, sandbox copy)", () => {
  const record = (id: string, verification: string, country = "bangladesh", category = "flowers") => ({
    id, country, category, subject: id, filename: `${id}.jpg`, localPath: `/images/countries/${country}/${category}/${id}.jpg`, src: "", alt: id, caption: "", credit: "t", originalUrl: `https://images.pexels.com/photos/${id}.jpeg`,
    originalUrlSeenOnPage: true, sourceUrl: "https://www.pexels.com/x", license: "Pexels License", licenseUrl: "https://www.pexels.com/license/", attribution: "", section: "", note: "", downloadStatus: "failed", downloadError: "", imgbbUrl: "",
    relatedContentIds: [], verification, verificationNote: "", verifiedOn: "",
  });

  test("rejects HTML pages and HTTP errors, skips unchecked sources, never overwrites silently, flags duplicates", async () => {
    // Noise, so the files are large enough to pass the size check (a flat colour compresses below 5 KB).
    const noise = (step: number) => { const b = Buffer.alloc(900 * 600 * 3); for (let i = 0; i < b.length; i++) b[i] = (i * step) % 251; return sharp(b, { raw: { width: 900, height: 600, channels: 3 } }).jpeg({ quality: 95 }).toBuffer(); };
    const good = await noise(7919);
    const other = await noise(6151);
    const server = createServer((req, res) => {
      const id = req.url!.split("/").pop()!.split("?")[0]!.replace(".jpeg", "");
      if (id === "ok" || id === "twin") { res.writeHead(200, { "content-type": "image/jpeg" }); res.end(good); }
      else if (id === "other") { res.writeHead(200, { "content-type": "image/jpeg" }); res.end(other); }
      else if (id === "html") { res.writeHead(200, { "content-type": "image/jpeg" }); res.end("<html>" + "x".repeat(8000) + "</html>"); }
      else { res.writeHead(404); res.end("no"); }
    });
    await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
    const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    const dir = mkdtempSync(join(tmpdir(), "nn-dl-"));
    try {
      mkdirSync(join(dir, "scripts"), { recursive: true });
      mkdirSync(join(dir, "src/data"), { recursive: true });
      for (const f of ["download-images.mjs", "image-manifest.mjs"]) copyFileSync(join("scripts", f), join(dir, "scripts", f));
      for (const f of ["species.ts", "wonders.ts", "countries.ts", "stories.ts", "categories.ts"]) copyFileSync(join("src/data", f), join(dir, "src/data", f));
      symlinkSync(join(process.cwd(), "node_modules"), join(dir, "node_modules"));
      const list = [record("ok", "source-page-checked"), record("twin", "source-page-checked"), record("html", "source-page-checked"), record("gone", "source-page-checked"), record("unchecked", "not-checked"), record("japan-one", "source-page-checked", "japan")];
      writeFileSync(join(dir, "src/data/images.json"), JSON.stringify(list, null, 2));
      // Asynchronous on purpose: a blocking call would stop this process from answering the script's requests.
      const run = async (...args: string[]) => {
        try { const r = await promisify(execFile)("node", ["scripts/download-images.mjs", "--retries=0", ...args], { cwd: dir, encoding: "utf8", env: { ...process.env, IMAGE_HOST_OVERRIDE: base } }); return { code: 0, out: `${r.stdout}${r.stderr}` }; }
        catch (e) { const x = e as { code: number; stdout: string; stderr: string }; return { code: x.code, out: `${x.stdout}${x.stderr}` }; }
      };
      const first = await run("--country=bangladesh");
      expect(first.code).toBe(1);
      expect(first.out).toContain("ok      ok");
      expect(first.out).toMatch(/FAILED  html .*not JPEG, PNG or WebP|FAILED  html/);
      expect(first.out).toMatch(/FAILED  gone .*HTTP 404/);
      expect(first.out).toContain("DUPLICATE twin has identical content to ok");
      expect(first.out).toContain("1 skipped because their source page was not checked");
      expect(existsSync(join(dir, "public/images/countries/bangladesh/flowers/ok.jpg"))).toBe(true);
      expect(existsSync(join(dir, "public/images/countries/bangladesh/flowers/html.jpg"))).toBe(false);
      expect(existsSync(join(dir, "public/images/countries/bangladesh/flowers/unchecked.jpg"))).toBe(false);
      expect(existsSync(join(dir, "public/images/countries/japan/flowers/japan-one.jpg"))).toBe(false); // country filter
      const stored = JSON.parse(readFileSync(join(dir, "src/data/images.json"), "utf8")) as Array<{ id: string; downloadStatus: string }>;
      expect(Object.fromEntries(stored.map((r) => [r.id, r.downloadStatus]))).toMatchObject({ ok: "downloaded", html: "failed", gone: "failed" });

      const before = statSync(join(dir, "public/images/countries/bangladesh/flowers/ok.jpg")).mtimeMs;
      const again = await run("--country=bangladesh");
      expect(again.out).toContain("(already present)");
      expect(statSync(join(dir, "public/images/countries/bangladesh/flowers/ok.jpg")).mtimeMs).toBe(before);

      const forced = await run("--country=bangladesh", "--category=flowers", "--force");
      expect(forced.out).toContain("ok      ok");
      expect(existsSync(join(dir, "public/images/countries/bangladesh/flowers/ok.jpg.previous"))).toBe(true);

      const dry = await run("--dry-run");
      expect(dry.code).toBe(0);
      expect(dry.out).toContain("would fetch  ok");
      expect(dry.out).not.toContain("would fetch  unchecked");
    } finally { server.close(); }
  });
});

test("country image reports agree with the records and never claim files or verification that do not exist", () => {
  const global = readFileSync("claude/image-reports/GLOBAL.md", "utf8");
  const total = global.split("\n").find((l) => l.startsWith("| **All**"))!.split("|").map((c) => c.trim());
  // columns: "", All, species, with record, records, checked, candidate leads, on disk, visually verified, hosted (candidate column added in the final mission)
  expect(Number(total[4])).toBe(images.length);
  expect(Number(total[7])).toBe(images.filter((i) => i.downloadStatus === "downloaded" && existsSync(`public${i.localPath}`)).length);
  expect(Number(total[8])).toBe(images.filter((i) => i.verification === "verified-by-user").length);
  expect(Number(total[9])).toBe(images.filter((i) => i.imgbbUrl).length);
  for (const country of ["bangladesh", "japan", "india", "brazil", "australia", "indonesia", "nepal", "south-africa"]) {
    expect(existsSync(`claude/image-reports/${country}.md`), country).toBe(true);
  }
});

test("candidate sheet lists leads only: none downloaded, inspected, licensed or approved", () => {
  const rows = readFileSync("claude/image-candidates.csv", "utf8").trim().split("\n");
  const head = (rows[0] as string).split(",");
  const col = (n: string) => head.indexOf(n);
  expect(rows.length - 1).toBe(12);
  for (const line of rows.slice(1)) {
    const c = line.split(",") as string[];
    expect(c[col("downloaded")] as string).toBe("no");
    expect(c[col("visually_inspected")]).toBe("no");
    expect(c[col("licence_known")]).toBe("no");
    expect(c[col("status")]).toBe("needs-review");
  }
  const global = readFileSync("claude/image-reports/GLOBAL.md", "utf8").split("\n").find((l) => l.startsWith("| **All**"))!.split("|").map((x) => x.trim());
  expect(Number(global[6])).toBe(12);
});
