import AxeBuilder from "@axe-core/playwright";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "./fixtures";
import { categories } from "../../src/data/categories";
import { countries } from "../../src/data/countries";
import images from "../../src/data/images.json" with { type: "json" };
import { references } from "../../src/data/references";
import { resolveSiteUrl } from "../../src/lib/site-url";
import { species } from "../../src/data/species";
import { stories } from "../../src/data/stories";
import { taxonomyChecks } from "../../src/data/taxonomy";
import { wonders } from "../../src/data/wonders";

/* Image records and the CSV workflow */

test("image records are complete, related to real content, and never hold a key or a non-ImgBB link", () => {
  const known = new Set([
    ...species.map((s) => `species:${s.id}`), ...countries.map((c) => `country:${c.id}`), ...wonders.map((w) => `wonder:${w.id}`),
    ...stories.map((s) => `story:${s.id}`), ...categories.map((c) => `category:${c.id}`), "shared:hero",
  ]);
  expect(new Set(images.map((i) => i.id)).size).toBe(images.length);
  for (const i of images) {
    for (const key of i.relatedContentIds) expect(known.has(key), `${i.id} -> ${key}`).toBe(true);
    for (const field of ["alt", "credit", "license", "licenseUrl", "sourceUrl", "subject", "country"] as const) expect(i[field], `${i.id} ${field}`).toBeTruthy();
    expect(["not-checked", "source-page-checked", "verified-by-user"]).toContain(i.verification);
    if (i.imgbbUrl) expect(i.imgbbUrl, i.id).toMatch(/^https:\/\/([a-z0-9-]+\.)?ibb\.co\//);
  }
  expect(JSON.stringify(images)).not.toMatch(/api[_-]?key|\bkey=/i);
});

test("every photo a record points at has an image record, and species without one are listed as placeholders", () => {
  const ids = new Set(images.map((i) => i.id));
  for (const s of species) if (s.photoId) expect(ids.has(s.photoId), s.id).toBe(true);
  expect(species.filter((s) => !s.photoId)).toHaveLength(73 - species.filter((s) => s.photoId).length);
  const report = readFileSync("IMAGE_STATUS_SPECIES.csv", "utf8").trim().split("\n");
  expect(report).toHaveLength(74);
});

test("the species image report agrees with the data", () => {
  const rows = readFileSync("IMAGE_STATUS_SPECIES.csv", "utf8").trim().split("\n").slice(1);
  const withPhoto = rows.filter((r) => r.split('","')[3] !== "").length;
  expect(withPhoto).toBe(species.filter((s) => s.photoId).length);
});

function sandbox() {
  const dir = mkdtempSync(join(tmpdir(), "nn-images-"));
  mkdirSync(join(dir, "src/data"), { recursive: true });
  copyFileSync("src/data/images.json", join(dir, "src/data/images.json"));
  copyFileSync("IMAGE_MANIFEST.csv", join(dir, "IMAGE_MANIFEST.csv"));
  return dir;
}
const importIn = (dir: string) => {
  try { return { code: 0, out: execFileSync("node", [join(process.cwd(), "scripts/image-import.mjs")], { cwd: dir, encoding: "utf8", stdio: "pipe" }) }; }
  catch (e) { return { code: (e as { status: number }).status, out: String((e as { stderr: string }).stderr) }; }
};
const appendRow = (dir: string, fields: Record<string, string>) => {
  const csv = readFileSync(join(dir, "IMAGE_MANIFEST.csv"), "utf8");
  const header = csv.split("\n")[0]!.split(",").map((h) => h.replaceAll('"', ""));
  writeFileSync(join(dir, "IMAGE_MANIFEST.csv"), `${csv.trimEnd()}\n${header.map((h) => `"${(fields[h] ?? "").replaceAll('"', '""')}"`).join(",")}\n`);
};

test("the CSV import changes nothing when the CSV is untouched", () => {
  const dir = sandbox();
  const result = importIn(dir);
  expect(result.code).toBe(0);
  expect(readFileSync(join(dir, "src/data/images.json"), "utf8")).toBe(readFileSync("src/data/images.json", "utf8"));
});

test("the CSV import rejects a hosted URL that is not https ImgBB or lacks credit, and saves nothing", () => {
  const dir = sandbox();
  appendRow(dir, { id: "hilsa-test", relatedContentIds: "species:hilsa", imgbbUrl: "http://example.com/x.jpg" });
  const result = importIn(dir);
  expect(result.code).toBe(1);
  expect(result.out).toContain("must start with https://");
  expect(result.out).toContain("credit is required");
  expect(readFileSync(join(dir, "src/data/images.json"), "utf8")).toBe(readFileSync("src/data/images.json", "utf8"));
});

test("the CSV import accepts a complete new row and keeps every existing URL", () => {
  const dir = sandbox();
  appendRow(dir, { id: "hilsa-test", relatedContentIds: "species:hilsa; category:wildlife", imgbbUrl: "https://i.ibb.co/abc123/hilsa.jpg", alt: "A hilsa fish", credit: "A. Person", license: "CC BY 4.0", sourceUrl: "https://example.org/hilsa", verification: "verified-by-user" });
  expect(importIn(dir).code).toBe(0);
  const saved = JSON.parse(readFileSync(join(dir, "src/data/images.json"), "utf8")) as typeof images;
  expect(saved).toHaveLength(images.length + 1);
  expect(saved.at(-1)?.relatedContentIds).toEqual(["species:hilsa", "category:wildlife"]);
  expect(saved.slice(0, images.length)).toEqual(images);
});

test("a species without a photo shows the labelled placeholder and no broken image", async ({ page }) => {
  const without = species.find((s) => !s.photoId)!;
  await page.goto(`/species/${without.id}`);
  await expect(page.locator("main header").getByText("Photo not available")).toBeVisible();
  await expect(page.locator("main header img")).toHaveCount(0);
});

test("a photo that fails to load falls back to the placeholder", async ({ page }) => {
  await page.route("**/_next/image**", (route) => route.abort());
  await page.goto("/species/hilsa");
  await page.goto("/species/indian-rhinoceros");
  await expect(page.locator("main header").getByText("Photo not available").first()).toBeVisible();
});

/* Taxonomy */

test("name checks point at real species and real sources, and are shown on the species page", async ({ page }) => {
  const refIds = new Set(references.map((r) => r.id));
  for (const c of taxonomyChecks) {
    expect(species.some((s) => s.id === c.speciesId), c.speciesId).toBe(true);
    if (c.referenceId) expect(refIds.has(c.referenceId), c.referenceId).toBe(true);
    if (c.status !== "unresolved") expect(c.acceptedName, c.speciesId).toBeTruthy();
  }
  await page.goto("/species/hoolock-gibbon");
  await expect(page.getByText("Other name preferred")).toBeVisible();
  await expect(page.getByText("Hoolock hoolock (Harlan, 1834)")).toBeVisible();
  await page.goto("/species/rock-python");
  await expect(page.getByText("Not resolved")).toBeVisible();
  await page.goto("/species/neelakurinji");
  await expect(page.getByText("Not cross-checked against a taxonomic database yet.")).toBeVisible();
});

test("no species gained an IUCN category in Phase 7", () => {
  expect(species.filter((s) => s.status).map((s) => s.id).sort()).toEqual(["african-penguin", "komodo-dragon"]);
});

/* Map */

test("map shapes are reachable by keyboard and show the selected country in words", async ({ page }) => {
  await page.goto("/explore/map");
  const nepal = page.locator('svg [data-country="nepal"]');
  await nepal.focus();
  await page.keyboard.press("Enter");
  await expect(nepal).toHaveAttribute("aria-pressed", "true");
  await expect(nepal).toHaveAttribute("aria-label", "Nepal (selected)");
  await expect(page.getByRole("heading", { level: 3, name: "Nepal" })).toBeVisible();
  await page.locator('svg [data-country="japan"]').focus();
  await page.keyboard.press("Space");
  await expect(nepal).toHaveAttribute("aria-pressed", "false");
});

/* SEO and social */

test("a default social image exists and pages without a photo advertise it", async ({ page, request }) => {
  const res = await request.get("/opengraph-image");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
  await page.goto("/about");
  await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute("content", /opengraph-image/);
});

test("listing pages have a breadcrumb, structured data and a canonical address", async ({ page }) => {
  for (const [path, title] of [["/countries", "Countries"], ["/species", "Species"], ["/endangered", "Endangered species"], ["/stories", "Nature stories"], ["/explore/map", "World map"]] as const) {
    await page.goto(path);
    await expect(page.getByRole("navigation", { name: "Breadcrumb" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 1, name: title, exact: true })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path}$`));
    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(ld.some((t) => t.includes("BreadcrumbList")), path).toBe(true);
  }
});

/* Responsive, accessibility, console */

const widths = [320, 390, 768, 1024, 1440, 1920];
for (const width of widths) {
  test(`new and reworked pages fit at ${width}px with no horizontal scroll`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/countries", "/species", "/endangered", "/stories", "/explore/map", "/search", "/my-collection", "/countries/bangladesh", "/species/hilsa"]) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `${path} at ${width}`).toBe(true);
    }
  });
}

test("home country and category titles are not clipped by the save button", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  for (const [section, name] of [["#countries", "Bangladesh"], ["#countries", "South Africa"], ["#categories", "Endangered species"]] as const) {
    const heading = page.locator(`${section} h3`, { hasText: name }).first();
    const clipped = await heading.evaluate((el) => el.scrollWidth > el.clientWidth + 1);
    expect(clipped, name).toBe(false);
  }
});

for (const theme of ["light", "dark"] as const) {
  test(`reworked pages are accessible and quiet in the console (${theme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: theme });
    const problems: string[] = [];
    page.on("console", (m) => { if (["error", "warning"].includes(m.type())) problems.push(m.text()); });
    page.on("pageerror", (e) => problems.push(e.message));
    for (const path of ["/countries", "/species", "/endangered", "/stories", "/explore/map", "/search", "/my-collection", "/species/hoolock-gibbon"]) {
      await page.goto(path);
      expect((await new AxeBuilder({ page }).analyze()).violations, `${path} ${theme}`).toEqual([]);
    }
    expect(problems).toEqual([]);
  });
}

/* Phase 7.1: production address resolution, with explicit expected values. */
test.describe("site address resolution", () => {
  test("uses the configured origin and strips paths and slashes", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://www.example.com/" })).toEqual({ url: "https://www.example.com", configured: true });
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://www.example.com/some/path?x=1" }).url).toBe("https://www.example.com");
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "www.example.com" }).url).toBe("https://www.example.com");
  });
  test("falls back to the Vercel production host, then to localhost marked unconfigured", () => {
    expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "demo.example.com" })).toEqual({ url: "https://demo.example.com", configured: true });
    expect(resolveSiteUrl({})).toEqual({ url: "http://localhost:3000", configured: false });
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "   " }).configured).toBe(false);
  });
  test("ignores values that are not web addresses", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "javascript:alert(1)" }).configured).toBe(false);
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "ftp://files.example.com" }).configured).toBe(false);
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "http://" }).url).toBe("http://localhost:3000");
  });
});

/* Phase 7.1: the page content must be in the document when the load event fires. Detail routes used to have
   a loading.tsx, which made Next stream the real content into a hidden element and reveal it with a script
   that could run after "load" (and never ran without JavaScript). */
test.describe("detail content is in the first document, not streamed in behind a skeleton", () => {
  const samples = [
    ["/categories/wildlife", "<article"],
    ["/countries/bangladesh", "<h1"],
    ["/species/hilsa", "<h1"],
    ["/stories/wollemi-discovery", "<h1"],
  ] as const;
  for (const [path, marker] of samples) {
    test(`${path} has no skeleton or hidden streamed segment in its HTML`, async ({ request }) => {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
      const html = await res.text();
      expect(html, path).not.toContain("Loading page");
      expect(html, path).not.toMatch(/<div hidden id="S:\d+"/);
      expect(html, path).toContain(marker);
    });
  }

  test("a category list is already in the DOM at the load event, even on a slowed CPU", async ({ browser }) => {
    for (let i = 0; i < 6; i++) {
      const context = await browser.newContext();
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
      await page.goto("/categories/wildlife", { waitUntil: "load" });
      expect(await page.locator("main article").count(), `load ${i + 1}`).toBeGreaterThan(0);
      await context.close();
    }
  });
});
