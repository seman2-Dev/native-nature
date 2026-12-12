import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";
import images from "../../src/data/images.json" with { type: "json" };
import { countries } from "../../src/data/countries";
import { species } from "../../src/data/species";
import { stories } from "../../src/data/stories";

const categoryIds = ["national-flowers", "flowers", "plants", "trees", "fruits", "wildlife", "birds", "endangered-species", "medicinal-plants", "rare-plants", "natural-ecosystems", "natural-wonders"];
const routes = {
  country: countries.map((c) => ({ path: `/countries/${c.id}`, heading: c.name })),
  species: species.map((s) => ({ path: `/species/${s.id}`, heading: s.name })),
  category: categoryIds.map((id) => ({ path: `/categories/${id}`, heading: "" })),
  story: stories.map((s) => ({ path: `/stories/${s.id}`, heading: s.title })),
};
const all = Object.values(routes).flat();

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  return errors;
}

for (const theme of ["light", "dark"] as const) {
  for (const { path, heading } of all) {
    test(`${path} renders and is accessible (${theme})`, async ({ page }) => {
      const errors = collectErrors(page);
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      expect((await page.goto(path))!.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      if (heading) await expect(page.locator("h1")).toHaveText(heading);
      await expect(page.locator("html")).toHaveClass(theme === "dark" ? /dark/ : /^(?!.*dark)/);
      await expect(page.getByRole("navigation", { name: /breadcrumb/i })).toBeVisible();
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

for (const width of [320, 768, 1440]) {
  test(`detail pages do not scroll sideways at ${width}px`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    for (const { path } of all) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), path).toBeLessThanOrEqual(0);
    }
  });
}

test("country pages have sources and no empty sections", async ({ page }) => {
  for (const { path } of routes.country) {
    await page.goto(path);
    await expect(page.locator("#references [data-source]").first()).toBeVisible();
    for (const section of await page.locator("main section[id]").all())
      expect(await section.locator("li, p, figure").count(), `${path} #${await section.getAttribute("id")}`).toBeGreaterThan(0);
  }
});

test("species pages show a category only when one is recorded", async ({ page }) => {
  for (const s of species) {
    await page.goto(`/species/${s.id}`);
    await expect(page.locator("main header").getByText("IUCN Red List category not confirmed here.")).toHaveCount(s.status ? 0 : 1);
    await expect(page.locator("#references [data-source]").first()).toBeVisible();
  }
});

test("a national symbol is not presented as proof of native status", async ({ page }) => {
  await page.goto("/species/oriental-magpie-robin");
  await expect(page.getByText("Bangladesh: national bird")).toBeVisible();
  await expect(page.getByText("Not confirmed by the sources read")).toBeVisible();
});

/* Phase 6.1: explicit expectations, written by hand from the verified sources, not read from the dataset under test. */
const INDONESIA_WILDLIFE = ["Komodo dragon", "Timor deer", "Crab-eating macaque", "Rinca rat", "Dugong", "Sumatran orangutan", "Sumatran tiger"];

test("categories list exactly the verified entries they should, and none says it is empty", async ({ page }) => {
  const expected: Record<string, string[]> = {
    "medicinal-plants": ["Amloki", "Arjun", "Hijal", "Neem"],
    "rare-plants": ["Wollemi pine"],
    "endangered-species": ["African penguin", "Komodo dragon"],
    fruits: ["Amloki", "Jackfruit"],
  };
  for (const [id, names] of Object.entries(expected)) {
    await page.goto(`/categories/${id}`);
    await expect(page.getByText("No verified entries yet"), id).toHaveCount(0);
    const titles = (await page.locator("main article h3").allTextContents()).map((t) => t.trim()).sort();
    expect(titles, id).toEqual([...names].sort());
  }
  for (const id of ["national-flowers", "flowers", "plants", "trees", "wildlife", "birds", "natural-ecosystems", "natural-wonders"]) {
    await page.goto(`/categories/${id}`);
    await expect(page.getByText("No verified entries yet"), id).toHaveCount(0);
    expect(await page.locator("main article").count(), id).toBeGreaterThan(0);
  }
});

test("category country filter narrows and restores the list", async ({ page }) => {
  await page.goto("/categories/wildlife");
  const filter = page.getByRole("group", { name: "Filter by country" });
  await expect(page.locator("main article")).toHaveCount(46);
  await filter.getByRole("button", { name: "Indonesia" }).click();
  await expect(page.locator("main article")).toHaveCount(7);
  expect((await page.locator("main article h3").allTextContents()).map((t) => t.trim()).sort()).toEqual([...INDONESIA_WILDLIFE].sort());
  await expect(page.getByRole("status")).toHaveText("7 entries");
  await filter.getByRole("button", { name: "All countries" }).click();
  await expect(page.locator("main article")).toHaveCount(46);
});

for (const path of ["/countries/atlantis", "/species/dragon", "/categories/minerals", "/stories/missing"]) {
  test(`${path} returns the not-found page`, async ({ page }) => {
    expect((await page.goto(path))!.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "Page not found" }).first()).toBeVisible();
    await page.getByRole("link", { name: "Go to the homepage" }).click();
    await expect(page).toHaveURL(/\/$/);
  });
}

test("homepage links lead to detail pages and breadcrumbs lead back", async ({ page }) => {
  const journeys = [
    { link: () => page.locator("#country-bangladesh").getByRole("link", { name: "Explore Bangladesh" }), url: /\/countries\/bangladesh$/, back: "Countries" },
    { link: () => page.locator("#endangered").getByRole("link", { name: "Komodo dragon", exact: true }), url: /\/species\/komodo-dragon$/, back: "Home" },
    { link: () => page.locator("#categories").getByRole("link", { name: "Birds", exact: true }), url: /\/categories\/birds$/, back: "Categories" },
    { link: () => page.locator("#stories").getByRole("link", { name: "Full page: A grove found in 1994" }), url: /\/stories\/wollemi-discovery$/, back: "Stories" },
  ];
  for (const { link, url, back } of journeys) {
    await page.goto("/");
    await link().click();
    await expect(page).toHaveURL(url);
    await page.getByRole("navigation", { name: /breadcrumb/i }).getByRole("link", { name: back }).click();
    await expect(page).toHaveURL(/\/(#[a-z]+)?$/);
  }
});

test("related content links connect country, species and story", async ({ page }) => {
  await page.goto("/countries/australia");
  await page.locator("#trees").getByRole("link", { name: "Wollemi pine" }).click();
  await expect(page).toHaveURL(/\/species\/wollemi-pine$/);
  await page.locator("#stories").getByRole("link", { name: "A grove found in 1994" }).click();
  await expect(page).toHaveURL(/\/stories\/wollemi-discovery$/);
  await page.getByRole("link", { name: "Australia", exact: true }).first().click();
  await expect(page).toHaveURL(/\/countries\/australia$/);
});

test("every internal link and anchor on detail pages resolves", async ({ page, request }) => {
  test.setTimeout(180_000);
  const seen = new Set<string>();
  for (const { path } of all) {
    await page.goto(path);
    for (const href of await page.locator("main a[href^='/'], main a[href^='#']").evaluateAll((els) => els.map((e) => e.getAttribute("href")!)))
      seen.add(href.startsWith("#") ? `${path}${href}` : href);
  }
  const anchors = new Map<string, string[]>();
  for (const href of seen) {
    const [path = "/", hash] = href.split("#");
    anchors.set(path || "/", [...(anchors.get(path || "/") ?? []), ...(hash ? [hash] : [])]);
  }
  for (const [path, hashes] of anchors) {
    expect((await request.get(path)).status(), path).toBe(200);
    if (hashes.length) await page.goto(path);
    for (const hash of hashes) await expect(page.locator(`[id="${hash}"]`), `${path}#${hash}`).toHaveCount(1);
  }
});

test("detail pages have their own metadata", async ({ page }) => {
  for (const { path, heading } of [routes.country[0]!, routes.species[0]!, routes.story[0]!]) {
    await page.goto(path);
    await expect(page).toHaveTitle(new RegExp(heading));
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", new RegExp(`${path}$`));
    await expect(page.locator("meta[property='og:title']")).toHaveAttribute("content", new RegExp(heading));
    await expect(page.locator("meta[name=description]")).toHaveAttribute("content", /\S/);
  }
  const sitemap = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
  for (const { path } of all) expect(sitemap, path).toContain(`${path}</loc>`);
});

test("photos load with a credit, and fall back when they fail", async ({ page }) => {
  await page.goto("/countries/india");
  const hero = page.locator("main header figure");
  // The photo itself is a stub (see fixtures), so this checks wiring, not the real picture.
  await expect(hero.locator("img")).toHaveAttribute("src", /_next\/image\?url=.*(pexels|%2Fimages%2Fcountries)/);
  await expect(hero.locator("img")).toHaveJSProperty("complete", true);
  await expect(hero.getByText("Photo not available")).toHaveCount(0);
  await expect(hero.getByRole("link", { name: "Arunkumar H G" })).toBeVisible();
  await page.route("**/_next/image**", (route) => route.abort());
  await page.reload();
  await expect(hero.getByText("Photo not available")).toBeVisible();
});

test("image manifest is complete and organised by country", async () => {
  expect(new Set(images.map((i) => i.id)).size).toBe(images.length);
  expect(new Set(images.map((i) => i.localPath)).size).toBe(images.length);
  expect(new Set(images.map((i) => i.country))).toEqual(new Set(countries.map((c) => c.id)));
  for (const i of images) {
    expect(i.localPath).toBe(`/images/countries/${i.country}/${i.category}/${i.filename}`);
    expect(i.filename).not.toMatch(/^(image|photo)\d*\./);
    expect(["downloaded", "failed"], i.id).toContain(i.downloadStatus);
    // A record may claim success only if the file is really there.
    if (i.downloadStatus === "downloaded") expect(readFileSync(`public${i.localPath}`).length, i.id).toBeGreaterThan(5000);
    expect(i).toHaveProperty("imgbbUrl");
  }
  expect(readFileSync("IMAGE_MANIFEST.csv", "utf8").trim().split("\n")).toHaveLength(images.length + 1);
});
