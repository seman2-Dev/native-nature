import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";
import { species } from "../../src/data/species";
import { applyState, getOptions, readState, type Filterable } from "../../src/lib/filters";

/**
 * Phase 6.1. Controlled mock items stand in for data the real dataset no longer has,
 * for example a category with no entries. They are not content and never reach the site.
 */
const mock = (key: string, title: string, facets: Filterable["facets"]): Filterable => ({ key, title, names: [title], keywords: [], text: [], facets });
const mockCategories = [
  mock("category:empty-a", "Mock empty A", { type: ["categories"], has: ["nothing"], country: [] }),
  mock("category:empty-b", "Mock empty B", { type: ["categories"], has: ["nothing"], country: [] }),
  mock("category:wonders", "Mock with wonders", { type: ["categories"], has: ["wonders"], country: ["indonesia"] }),
  mock("category:species", "Mock with species", { type: ["categories"], has: ["species", "wonders"], country: ["japan"] }),
  mock("species:one", "Mock species", { type: ["species"], country: ["japan"], has: undefined }),
];
const state = (query: string) => readState(new URLSearchParams(query), ["country", "type", "has", "kind", "habitat", "status"]);

test("the 'No entries yet' filter finds exactly the categories with nothing in them (mock items)", () => {
  const found = applyState(mockCategories, state("type=categories&has=nothing"));
  expect(found.map((i) => i.title)).toEqual(["Mock empty A", "Mock empty B"]);
});

test("'Available content' options list only values that occur, including 'No entries yet' when it does (mock items)", () => {
  expect(getOptions(mockCategories, "has", state("type=categories"))).toEqual(["species", "wonders", "nothing"]);
  const without = mockCategories.filter((i) => !i.facets.has?.includes("nothing"));
  expect(getOptions(without, "has", state("type=categories"))).toEqual(["species", "wonders"]);
  expect(getOptions([], "has", state("type=categories"))).toEqual([]);
});

test("a country filter that matches nothing returns an empty list, and clearing it restores the list (mock items)", () => {
  expect(applyState(mockCategories, state("country=nepal"))).toEqual([]);
  expect(applyState(mockCategories, state("country=japan")).map((i) => i.title)).toEqual(["Mock with species", "Mock species"]);
  expect(applyState(mockCategories, state("")).length).toBe(5);
});

test("sorting is stable A to Z and Z to A (mock items)", () => {
  const titles = (q: string) => applyState(mockCategories, state(q)).map((i) => i.title);
  expect(titles("sort=az")).toEqual(["Mock empty A", "Mock empty B", "Mock species", "Mock with species", "Mock with wonders"]);
  expect(titles("sort=za")).toEqual([...titles("sort=az")].reverse());
});

test("a category filter with no match shows the empty state, and Clear all restores the list", async ({ page }) => {
  await page.goto("/categories/fruits?country=japan");
  await expect(page.getByRole("heading", { name: "Nothing matches" })).toBeVisible();
  await expect(page.locator("main article")).toHaveCount(0);
  await page.getByRole("button", { name: "Clear all" }).last().click();
  await expect(page.locator("main article")).toHaveCount(2);
});

test("the search filter shows no 'No entries yet' option while every real category has entries", async ({ page }) => {
  await page.goto("/search?type=categories");
  const has = page.getByRole("combobox", { name: "Available content", exact: true });
  await expect(has.locator("option")).toHaveText(["Any", "Species", "National symbols without a species page", "Natural wonders"]);
});

/* Explicit expectations for data invariants, written from the Phase 6.1 source check. */
test("only these records are marked native, and only these endemic, as the sources word it", () => {
  expect(species.filter((s) => s.native).map((s) => s.id).sort()).toEqual([
    "amami-rabbit", "golden-lion-tamarin", "jackfruit", "keora", "komodo-dragon", "lion-tailed-macaque", "neem", "nilgiri-langur", "nilgiri-tahr",
    "rinca-rat", "sumatran-orangutan", "viola-kitamiana", "white-water-lily", "wollemi-pine",
  ]);
  expect(species.filter((s) => s.endemic).map((s) => s.id).sort()).toEqual(["lion-tailed-macaque", "nilgiri-langur", "nilgiri-tahr", "rinca-rat", "sumatran-orangutan", "viola-kitamiana"]);
  // Phase 7: Kew's Plants of the World Online lists Bangladesh as native for keora and the white water lily, so they are now native. Amloki still has no such source.
  expect(species.find((s) => s.id === "amloki")?.native).toBe(false);
});

test("record totals are fixed: 73 species, 33 recorded in Bangladesh", () => {
  expect(species).toHaveLength(73);
  expect(species.filter((s) => s.recordedIn.includes("bangladesh"))).toHaveLength(33);
});

/* Listing pages and the map route added in Phase 6.1. */
const listings = [
  { path: "/countries", h1: "Countries", cards: 8, first: "Bangladesh" },
  { path: "/species", h1: "Species", cards: 73, first: "Amloki" },
  { path: "/endangered", h1: "Endangered species", cards: 2, first: "African penguin" },
  { path: "/stories", h1: "Nature stories", cards: 8, first: undefined },
];
for (const l of listings) {
  test(`${l.path} lists ${l.cards} records, searches, sorts and has no accessibility violations`, async ({ page }) => {
    await page.goto(l.path);
    await expect(page.getByRole("heading", { level: 1, name: l.h1, exact: true })).toBeVisible();
    await expect(page.locator("main article")).toHaveCount(l.cards);
    if (l.first) {
      await page.getByRole("searchbox").or(page.getByRole("combobox").first()).first().fill(l.first);
      await expect(page.locator("main article").first().getByRole("link", { name: l.first })).toBeVisible();
    }
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test("the endangered listing holds exactly the two confirmed species and links to each", async ({ page }) => {
  await page.goto("/endangered");
  expect((await page.locator("main article h3").allTextContents()).map((t) => t.trim()).sort()).toEqual(["African penguin", "Komodo dragon"]);
  await page.getByRole("link", { name: "Komodo dragon" }).first().click();
  await expect(page).toHaveURL(/\/species\/komodo-dragon$/);
});

test("the species listing filters by country and by status", async ({ page }) => {
  await page.goto("/species?country=bangladesh");
  await expect(page.locator("main article")).toHaveCount(33);
  await page.goto("/species?status=CR");
  await expect(page.locator("main article h3")).toHaveText(["African penguin"]);
});

test("the world map route shows the map, a country list as fallback, and opens a country", async ({ page }) => {
  await page.goto("/explore/map");
  await expect(page.getByRole("heading", { level: 1, name: "World map" })).toBeVisible();
  await expect(page.locator("svg [data-country]")).toHaveCount(8);
  const list = page.getByRole("navigation", { name: "Countries in the collection" });
  await expect(list.getByRole("link")).toHaveCount(8);
  // Map shapes are now keyboard buttons too (Phase 7), so choose the one in the country list.
  await page.getByRole("list", { name: "Choose a country" }).getByRole("button", { name: "Nepal", exact: true }).click();
  await page.getByRole("link", { name: "Open country page" }).click();
  await expect(page).toHaveURL(/\/countries\/nepal$/);
});

test("the world map route has no accessibility violations and no horizontal overflow on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of ["/explore/map", "/countries", "/species", "/endangered", "/stories"]) {
    await page.goto(path);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), path).toBe(true);
  }
  await page.goto("/explore/map");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("the footer links to every listing page", async ({ page }) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  for (const [name, href] of [["All countries", "/countries"], ["All species", "/species"], ["Endangered species list", "/endangered"], ["All stories", "/stories"], ["World map", "/explore/map"]]) {
    await expect(footer.getByRole("link", { name: name!, exact: true })).toHaveAttribute("href", href!);
  }
});
