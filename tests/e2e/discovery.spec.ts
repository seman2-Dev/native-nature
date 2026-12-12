import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";
import { countries } from "../../src/data/countries";
import { species } from "../../src/data/species";
import { stories } from "../../src/data/stories";
import { wonders } from "../../src/data/wonders";

const KEY = "native-nature:collection";
const field = (page: Page) => page.getByRole("combobox", { name: "Search names, places and descriptions" });
const cards = (page: Page) => page.locator("main article");
const titles = (page: Page) => page.locator("main article h3").allInnerTexts();
const count = (page: Page) => page.getByRole("main").getByRole("status").first();
const card = (page: Page, key: string) => page.locator(`main article[data-key="${key}"]`);
const stored = (page: Page) => page.evaluate((k) => localStorage.getItem(k), KEY);
const seed = (page: Page, value: string) => page.addInitScript(([k, v]) => {
  if (!sessionStorage.getItem("seeded")) { localStorage.setItem(k!, v!); sessionStorage.setItem("seeded", "1"); }
}, [KEY, value]);
const saved = (...items: string[]) => JSON.stringify({ version: 1, items });

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && /hydrat|error/i.test(m.text()) && errors.push(m.text()));
  return errors;
}

/* Search */

for (const [what, query, key] of [
  ["country", "bangladesh", "country:bangladesh"],
  ["common name", "Komodo Dragon", "species:komodo-dragon"],
  ["scientific name", "wollemia nobilis", "species:wollemi-pine"],
  ["partial word", "wollem", "species:wollemi-pine"],
  ["local name", "doel", "species:oriental-magpie-robin"],
  ["natural wonder", "yakushima", "wonder:yakushima"],
  ["story", "grove found", "story:wollemi-discovery"],
  ["category", "medicinal", "category:medicinal-plants"],
] as const) {
  test(`search by ${what} finds it`, async ({ page }) => {
    await page.goto("/search");
    await field(page).fill(query);
    await expect(card(page, key)).toBeVisible();
    await expect(count(page)).toHaveText(new RegExp(`^${await cards(page).count()} results?$`));
  });
}

test("the unfiltered page lists every record", async ({ page }) => {
  await page.goto("/search");
  const total = countries.length + species.length + wonders.length + stories.length + 12;
  await expect(cards(page)).toHaveCount(total);
  await expect(count(page)).toHaveText(`${total} results`);
});

test("no matches shows an empty state with a way back", async ({ page }) => {
  await page.goto("/search?q=zzzzqqq");
  await expect(page.getByText("Nothing matches")).toBeVisible();
  await expect(count(page)).toHaveText("0 results");
  await page.getByRole("main").getByRole("button", { name: "Clear all" }).last().click();
  await expect(page).toHaveURL(/\/search$/);
  await expect(cards(page).first()).toBeVisible();
});

test("clear search button empties the field and keeps focus", async ({ page }) => {
  await page.goto("/search");
  await field(page).fill("tiger");
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(field(page)).toHaveValue("");
  await expect(field(page)).toBeFocused();
  await expect(page).toHaveURL(/\/search$/);
});

test("clicking a result opens its detail page", async ({ page }) => {
  await page.goto("/search?q=komodo+dragon");
  await card(page, "species:komodo-dragon").getByRole("heading").getByRole("link").click();
  await expect(page).toHaveURL(/\/species\/komodo-dragon$/);
  await expect(page.locator("h1")).toHaveText("Komodo dragon");
});

test("suggestions work from the keyboard", async ({ page }) => {
  await page.goto("/search");
  await field(page).fill("komodo dr");
  await expect(field(page)).toHaveAttribute("aria-expanded", "true");
  await field(page).press("Escape");
  await expect(field(page)).toHaveAttribute("aria-expanded", "false");
  await expect(field(page)).toHaveValue("komodo dr");
  await field(page).press("ArrowDown");
  const first = page.getByRole("option").first();
  await expect(first).toHaveAttribute("aria-selected", "true");
  await expect(field(page)).toHaveAttribute("aria-activedescendant", (await first.getAttribute("id"))!);
  await field(page).press("Enter");
  await expect(page).toHaveURL(/\/species\/komodo-dragon$/);
});

test("header search opens, suggests and submits from the keyboard", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("button", { name: "Search", exact: true }).press("Enter");
  const input = page.getByRole("dialog").getByRole("combobox");
  await expect(input).toBeFocused();
  await input.fill("sundar");
  await expect(page.getByRole("option").first()).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target + " " + n.failureSummary).slice(0, 2).join(" | ")}`)).toEqual([]);
  await input.press("Enter");
  await expect(page).toHaveURL(/\/search\?q=sundar$/);
  await expect(field(page)).toHaveValue("sundar");
  await expect(card(page, "wonder:sundarbans")).toBeVisible();
});

test("header search updates the results when already on the search page", async ({ page }) => {
  await page.goto("/search?q=tiger");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  const input = page.getByRole("dialog").getByRole("combobox");
  await input.fill("penguin");
  await input.press("Enter");
  await expect(field(page)).toHaveValue("penguin");
  await expect(card(page, "species:african-penguin")).toBeVisible();
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Browse and filter everything" }).click();
  await expect(field(page)).toHaveValue("");
  await page.goBack();
  await expect(field(page)).toHaveValue("penguin");
});

test("typing quickly, with spaces, is never overwritten by the address", async ({ page }) => {
  await page.goto("/search");
  await field(page).pressSequentially("  komodo dragon  ", { delay: 5 });
  await expect(page).toHaveURL(/q=\+*komodo\+dragon/);
  await page.waitForTimeout(500);
  await expect(field(page)).toHaveValue("  komodo dragon  ");
});

/* Filtering and sorting */

test("a single filter narrows results and is written to the address", async ({ page }) => {
  await page.goto("/search");
  await page.getByRole("combobox", { name: "Content type", exact: true }).selectOption("stories");
  await expect(page).toHaveURL(/type=stories/);
  await expect(cards(page)).toHaveCount(stories.length);
});

test("filters combine, can be removed one at a time, and clear together", async ({ page }) => {
  await page.goto("/search");
  await page.getByRole("combobox", { name: "Content type", exact: true }).selectOption("species");
  await page.getByRole("group", { name: "Filter by country" }).getByRole("button", { name: "Bangladesh" }).click();
  const inBangladesh = species.filter((s) => s.recordedIn.includes("bangladesh")).length;
  await expect(cards(page)).toHaveCount(inBangladesh);
  await page.getByRole("combobox", { name: "Habitat", exact: true }).selectOption("mangrove");
  await expect(page).toHaveURL(/type=species.*country=bangladesh.*habitat=mangrove|habitat=mangrove/);
  const narrowed = await cards(page).count();
  expect(narrowed).toBeGreaterThan(0);
  expect(narrowed).toBeLessThan(inBangladesh);
  await page.getByRole("button", { name: "Remove filter Habitat: Mangrove" }).click();
  await expect(cards(page)).toHaveCount(inBangladesh);
  await expect(page).not.toHaveURL(/habitat/);
  await page.getByRole("button", { name: "Clear all" }).click();
  await expect(page).toHaveURL(/\/search$/);
  await expect(page.getByRole("button", { name: /^Remove filter/ })).toHaveCount(0);
});

test("conservation filter offers only categories that are recorded", async ({ page }) => {
  await page.goto("/search?type=species");
  const select = page.getByRole("combobox", { name: "Conservation status", exact: true });
  const codes = await select.locator("option").evaluateAll((o) => o.map((e) => (e as HTMLOptionElement).value).filter(Boolean));
  expect(codes.sort()).toEqual([...new Set(species.flatMap((s) => (s.status ? [s.status.code] : [])))].sort());
  await select.selectOption("CR");
  await expect(cards(page)).toHaveCount(1);
  await expect(card(page, "species:african-penguin")).toBeVisible();
});

test("category type and available content filters appear for categories only", async ({ page }) => {
  await page.goto("/search");
  await expect(page.getByRole("combobox", { name: "Category type", exact: true })).toHaveCount(0);
  await page.getByRole("combobox", { name: "Content type", exact: true }).selectOption("categories");
  await page.getByRole("combobox", { name: "Available content", exact: true }).selectOption("wonders");
  // Only "Natural ecosystems" and "Natural wonders" have wonder entries; the empty-category case is covered with mock items in phase6-1.spec.ts.
  await expect(cards(page)).toHaveCount(2);
  await expect(page.getByRole("combobox", { name: "Available content", exact: true }).locator("option", { hasText: "No entries yet" })).toHaveCount(0);
  await page.getByRole("combobox", { name: "Content type", exact: true }).selectOption("species");
  await expect(page.getByRole("combobox", { name: "Available content", exact: true })).toHaveCount(0);
  await expect(page).not.toHaveURL(/has=/);
});

test("sorting A to Z and Z to A, with no date sort offered", async ({ page }) => {
  await page.goto("/search?type=species");
  const sort = page.getByRole("combobox", { name: "Sort", exact: true });
  await sort.selectOption("az");
  await expect(page).toHaveURL(/sort=az/);
  const az = await titles(page);
  expect(az).toEqual([...az].sort((a, b) => a.localeCompare(b, "en")));
  await sort.selectOption("za");
  await expect.poll(() => titles(page)).toEqual([...az].reverse());
  await expect(sort.locator("option")).toHaveCount(3);
});

test("address parameters restore the view, survive reload and ignore junk", async ({ page }) => {
  await page.goto("/search?q=pine&type=species&country=australia&sort=za");
  for (let i = 0; i < 2; i++) {
    await expect(field(page)).toHaveValue("pine");
    await expect(page.getByRole("combobox", { name: "Content type", exact: true })).toHaveValue("species");
    await expect(page.getByRole("combobox", { name: "Sort", exact: true })).toHaveValue("za");
    await expect(cards(page)).toHaveCount(1);
    await page.reload();
  }
  await page.goto("/search?type=<script>&country=atlantis&sort=newest");
  await expect(page.getByRole("button", { name: /^Remove filter/ })).toHaveCount(0);
  await expect(cards(page).first()).toBeVisible();
});

test("category pages filter by country and keep it in the address", async ({ page }) => {
  await page.goto("/categories/wildlife?country=indonesia");
  await expect(cards(page)).toHaveCount(7);
  expect((await cards(page).locator("h3").allTextContents()).map((t) => t.trim()).sort()).toEqual(["Komodo dragon", "Timor deer", "Crab-eating macaque", "Rinca rat", "Dugong", "Sumatran orangutan", "Sumatran tiger"].sort());
  await expect(page.getByRole("button", { name: "Remove filter Country: Indonesia" })).toBeVisible();
});

/* My Nature Collection */

test("an empty collection explains itself and links onward", async ({ page }) => {
  await page.goto("/my-collection");
  await expect(page.getByText("Nothing saved yet")).toBeVisible();
  await page.getByRole("link", { name: "Browse everything" }).click();
  await expect(page).toHaveURL(/\/search$/);
});

test("all five content types can be saved, persist and be removed", async ({ page }) => {
  const errors = collectErrors(page);
  const targets = [
    ["/countries/japan", "Japan", "country:japan"],
    ["/species/komodo-dragon", "Komodo dragon", "species:komodo-dragon"],
    ["/categories/birds", "Birds", "category:birds"],
    ["/stories/wollemi-discovery", "A grove found in 1994", "story:wollemi-discovery"],
    ["/countries/japan", wonders.find((w) => w.id === "yakushima")!.name, "wonder:yakushima"],
  ] as const;
  for (const [path, name, key] of targets) {
    await page.goto(path);
    const button = page.getByRole("button", { name: `Save ${name}`, exact: true }).first();
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    expect(JSON.parse((await stored(page))!).items).toContain(key);
  }
  await page.reload();
  await expect(page.getByRole("link", { name: "My collection, 5 saved" })).toBeVisible();
  await page.goto("/my-collection");
  await expect(cards(page)).toHaveCount(5);
  await expect(page.locator("[data-total]")).toHaveText("5 saved items in total");
  await page.getByRole("button", { name: "Remove Japan" }).click();
  await expect(cards(page)).toHaveCount(4);
  await page.reload();
  await expect(cards(page)).toHaveCount(4);
  expect(errors).toEqual([]);
});

test("pressing save again removes the bookmark", async ({ page }) => {
  await page.goto("/species/sundari");
  const button = page.getByRole("button", { name: "Save Sundari" }).first();
  await button.click();
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "false");
  expect(JSON.parse((await stored(page))!).items).toEqual([]);
});

test("the same item saved in two places is stored once", async ({ page }) => {
  await page.goto("/");
  await page.locator("#country-bangladesh").getByRole("button", { name: "Save Bangladesh" }).click();
  await page.goto("/countries/bangladesh");
  await expect(page.getByRole("button", { name: "Save Bangladesh" })).toHaveAttribute("aria-pressed", "true");
  expect(JSON.parse((await stored(page))!).items).toEqual(["country:bangladesh"]);
});

test("collection search, type filter and sorting", async ({ page }) => {
  await seed(page, saved("species:komodo-dragon", "country:japan", "species:amami-rabbit", "story:three-flowers"));
  await page.goto("/my-collection");
  await expect(cards(page)).toHaveCount(4);
  await page.getByRole("combobox", { name: "Sort", exact: true }).selectOption("za");
  await expect.poll(() => titles(page)).toEqual(["Komodo dragon", "Japan", "Indonesia's three national flowers", "Amami rabbit"]);
  await page.getByRole("combobox", { name: "Sort", exact: true }).selectOption("az");
  await expect.poll(() => titles(page)).toEqual(["Amami rabbit", "Indonesia's three national flowers", "Japan", "Komodo dragon"]);
  await page.getByRole("combobox", { name: "Content type", exact: true }).selectOption("species");
  await expect(cards(page)).toHaveCount(2);
  await page.getByRole("combobox", { name: "Search your collection" }).fill("rabbit");
  await expect(cards(page)).toHaveCount(1);
  await expect(page.locator("[data-total]")).toHaveText("4 saved items in total");
});

test("clearing the collection asks first", async ({ page }) => {
  await seed(page, saved("country:japan", "country:nepal"));
  await page.goto("/my-collection");
  await page.getByRole("button", { name: "Clear collection" }).click();
  const dialog = page.getByRole("dialog", { name: "Clear your collection?" });
  await expect(dialog).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target + " " + n.failureSummary).slice(0, 2).join(" | ")}`)).toEqual([]);
  await dialog.getByRole("button", { name: "Keep them" }).click();
  await expect(cards(page)).toHaveCount(2);
  await page.getByRole("button", { name: "Clear collection" }).click();
  await page.keyboard.press("Escape");
  await expect(cards(page)).toHaveCount(2);
  await page.getByRole("button", { name: "Clear collection" }).click();
  await dialog.getByRole("button", { name: "Remove all" }).click();
  await expect(page.getByText("Nothing saved yet")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Nothing saved yet")).toBeVisible();
});

for (const [label, raw] of [
  ["broken JSON", "{not json"],
  ["a bare array", '["country:japan"]'],
  ["null", "null"],
  ["an unknown version", '{"version":99,"items":[]}'],
  ["items of the wrong type", '{"version":1,"items":"country:japan"}'],
] as const) {
  test(`malformed storage (${label}) is survived`, async ({ page }) => {
    const errors = collectErrors(page);
    await seed(page, raw);
    await page.goto("/my-collection");
    await expect(page.getByText("Some saved data could not be read")).toBeVisible();
    await expect(page.getByText("Nothing saved yet")).toBeVisible();
    await page.goto("/species/sundari");
    await page.getByRole("button", { name: "Save Sundari" }).first().click();
    expect(await stored(page)).toBe(saved("species:sundari"));
    expect(errors).toEqual([]);
  });
}

test("outdated, duplicate and foreign entries are left out", async ({ page }) => {
  await seed(page, '{"version":1,"items":["country:japan","country:japan","species:dodo",42,null,"country:nepal"]}');
  await page.goto("/my-collection");
  await expect(cards(page)).toHaveCount(2);
  await expect(page.getByText("Some saved data could not be read")).toBeVisible();
});

test("blocked storage keeps the collection for the visit and says so", async ({ page }) => {
  await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error("blocked"); }; });
  await page.goto("/species/sundari");
  const button = page.getByRole("button", { name: "Save Sundari" }).first();
  await button.click();
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByText("This browser would not store your collection", { exact: false })).toBeVisible();
});

test("a change in one tab shows in another", async ({ page, context }) => {
  await page.goto("/my-collection");
  const other = await context.newPage();
  await other.goto("/species/sundari");
  await other.getByRole("button", { name: "Save Sundari" }).first().click();
  await expect(card(page, "species:sundari")).toBeVisible();
});

/* General */

const full = saved("country:japan", "species:komodo-dragon", "wonder:sundarbans", "story:three-flowers", "category:birds");

for (const theme of ["light", "dark"] as const) {
  for (const [name, path, data] of [["search", "/search", ""], ["no results", "/search?q=zzzz", ""], ["empty collection", "/my-collection", ""], ["full collection", "/my-collection", full]] as const) {
    test(`${name} is accessible without console errors (${theme})`, async ({ page }) => {
      const errors = collectErrors(page);
      if (data) await seed(page, data);
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      await page.goto(path);
      await expect(page.locator("h1")).toHaveCount(1);
      if (data) await expect(cards(page)).toHaveCount(5);
      expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target + " " + n.failureSummary).slice(0, 2).join(" | ")}`)).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

test("saved items cause no hydration errors on prerendered pages", async ({ page }) => {
  const errors = collectErrors(page);
  await seed(page, full);
  for (const path of ["/", "/search?type=species", "/countries/japan", "/species/komodo-dragon", "/categories/birds", "/stories/three-flowers", "/my-collection"]) {
    await page.goto(path);
    await expect(page.getByRole("link", { name: "My collection, 5 saved" })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

for (const width of [320, 390, 768, 1280, 1440]) {
  test(`new features fit at ${width}px`, async ({ page }) => {
    await seed(page, full);
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/search", "/search?q=sundari&type=species", "/my-collection", "/categories/wildlife"]) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), path).toBeLessThanOrEqual(0);
      await expect(page.getByRole("button", { name: "Search", exact: true })).toBeInViewport();
      await expect(page.getByRole("link", { name: /^My collection/ }).first()).toBeInViewport();
    }
  });
}

test("navigation reaches search and the collection, and their links resolve", async ({ page, request }) => {
  await seed(page, full);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Search and filter" }).click();
  await expect(page).toHaveURL(/\/search$/);
  const hrefs = new Set<string>();
  for (const path of ["/search", "/my-collection"]) {
    await page.goto(path);
    await expect(cards(page).first()).toBeVisible();
    for (const href of await page.locator("main a[href^='/']").evaluateAll((els) => els.map((e) => e.getAttribute("href")!))) hrefs.add(href);
  }
  for (const href of hrefs) expect((await request.get(href.split("#")[0]!)).status(), href).toBe(200);
});
