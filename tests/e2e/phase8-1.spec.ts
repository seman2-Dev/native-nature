import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { expect, test } from "./fixtures";

/** Phase 8.1 helper scripts: Commons metadata lookup (report only) and the review gallery. Local mock server, no network. */
const run = async (cwd: string, script: string, args: string[], env: Record<string, string> = {}) => {
  try { const r = await promisify(execFile)("node", [join(process.cwd(), "scripts", script), ...args], { cwd, encoding: "utf8", env: { ...process.env, ...env } }); return { code: 0, out: `${r.stdout}${r.stderr}` }; }
  catch (e) { const x = e as { code: number; stdout: string; stderr: string }; return { code: x.code, out: `${x.stdout}${x.stderr}` }; }
};

test("commons lookup reports licence and creator, flags non-free licences, and approves nothing", async () => {
  const seen: string[] = [];
  const meta = (license: string, artist: string) => ({ LicenseShortName: { value: license }, LicenseUrl: { value: "https://example.org/licence" }, Artist: { value: artist }, Credit: { value: "Own work" } });
  const server = createServer((req, res) => {
    seen.push(String(req.headers["user-agent"]));
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ query: { pages: {
      "1": { title: "File:Free.jpg", categories: [{ title: "Category:Tenualosa ilisha" }], imageinfo: [{ descriptionurl: "https://commons.example/wiki/File:Free.jpg", url: "https://upload.example/Free.jpg", mime: "image/jpeg", width: 2000, height: 1300, size: 900000, extmetadata: meta("CC BY-SA 4.0", '<a href="x">Jane &amp; Co</a>') }] },
      "2": { title: "File:Nc.jpg", imageinfo: [{ descriptionurl: "u", url: "v", mime: "image/jpeg", width: 1, height: 1, size: 1, extmetadata: meta("CC BY-NC 4.0", "Someone") }] },
      "3": { title: "File:Nd.jpg", imageinfo: [{ descriptionurl: "u", url: "v", mime: "image/jpeg", width: 1, height: 1, size: 1, extmetadata: meta("CC BY-ND 2.0", "Someone") }] },
      "4": { title: "File:Pd.jpg", imageinfo: [{ descriptionurl: "u", url: "v", mime: "image/jpeg", width: 1, height: 1, size: 1, extmetadata: meta("Public domain", "Someone") }] },
      "-1": { title: "File:Missing.jpg", missing: "" },
    } } }));
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const dir = mkdtempSync(join(tmpdir(), "nn-commons-"));
  try {
    const result = await run(dir, "commons-lookup.mjs", ["File:Free.jpg", "Nc.jpg", "Nd.jpg", "Pd.jpg", "Missing.jpg", "--out=c.json"], { COMMONS_API_OVERRIDE: `http://127.0.0.1:${(server.address() as AddressInfo).port}/w/api.php` });
    expect(result.code).toBe(0);
    const list = JSON.parse(readFileSync(join(dir, "c.json"), "utf8")) as Array<Record<string, unknown>>;
    const by = Object.fromEntries(list.map((x) => [x.title, x]));
    expect(by["File:Free.jpg"]).toMatchObject({ licenseAcceptable: true, creator: "Jane & Co", license: "CC BY-SA 4.0", verification: "needs-review", width: 2000 });
    expect(by["File:Nc.jpg"]).toMatchObject({ licenseAcceptable: false });
    expect(by["File:Nd.jpg"]).toMatchObject({ licenseAcceptable: false });
    expect(by["File:Pd.jpg"]).toMatchObject({ licenseAcceptable: true });
    expect(by["File:Missing.jpg"]).toMatchObject({ status: "not-found-or-no-file" });
    for (const x of list) expect(x.verification ?? "needs-review").not.toBe("verified");
    expect(seen[0]).toContain("NativeNature");
    expect(result.out).toContain("CHECK LICENCE");
  } finally { server.close(); }
});

test("commons lookup with no titles fails clearly", async () => {
  const result = await run(tmpdir(), "commons-lookup.mjs", []);
  expect(result.code).toBe(2);
  expect(result.out).toContain("at least one title");
});

test("review gallery shows a photo only when its file exists and starts with every box unchecked", async () => {
  const dir = mkdtempSync(join(tmpdir(), "nn-gallery-"));
  mkdirSync(join(dir, "src/data"), { recursive: true });
  mkdirSync(join(dir, "public/images/countries/bangladesh/fruits"), { recursive: true });
  writeFileSync(join(dir, "public/images/countries/bangladesh/fruits/real.jpg"), "stand-in file: the gallery only checks that a file exists");
  const base = { country: "bangladesh", category: "fruits", alt: "alt", credit: "C", sourceUrl: "https://example.org/s", license: "CC BY 4.0", licenseUrl: "https://example.org/l", verification: "not-checked", downloadStatus: "failed", relatedContentIds: ["species:x"] };
  writeFileSync(join(dir, "src/data/images.json"), JSON.stringify([
    { ...base, id: "has-file", subject: "Has file", localPath: "/images/countries/bangladesh/fruits/real.jpg" },
    { ...base, id: "no-file", subject: "No file", localPath: "/images/countries/bangladesh/fruits/missing.jpg" },
  ]));
  const result = await run(dir, "image-gallery.mjs", []);
  expect(result.out).toContain("2 records, 1 with a local file");
  const html = readFileSync(join(dir, "IMAGE_REVIEW_GALLERY.html"), "utf8");
  expect(html.match(/<img /g)?.length).toBe(1);
  expect(html).toContain("no local file");
  expect(html).not.toMatch(/<input type="checkbox" checked/);
  expect(html).toContain('rel="noopener noreferrer"');
});
