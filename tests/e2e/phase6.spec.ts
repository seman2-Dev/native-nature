import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";
import { categories } from "../../src/data/categories";
import { countries } from "../../src/data/countries";
import { speciesHabitats, wonderHabitats } from "../../src/data/habitats";
import { references } from "../../src/data/references";
import { species } from "../../src/data/species";
import { speciesProfiles } from "../../src/data/species-profiles";
import { stories } from "../../src/data/stories";
import { wonders } from "../../src/data/wonders";

const unique = (list: string[]) => new Set(list).size === list.length;
const pages = [
  "/", "/countries", "/species", "/endangered", "/stories", "/explore/map", "/search", "/about", "/privacy", "/terms",
  ...countries.map((c) => `/countries/${c.id}`), ...species.map((s) => `/species/${s.id}`),
  ...categories.map((c) => `/categories/${c.id}`), ...stories.map((s) => `/stories/${s.id}`),
];

test("records are consistent: unique ids, real links, known sources", async () => {
  for (const ids of [species.map((s) => s.id), wonders.map((w) => w.id), stories.map((s) => s.id), references.map((r) => r.id), references.map((r) => r.url), species.map((s) => s.name)]) expect(unique(ids)).toBe(true);
  const speciesIds = new Set(species.map((s) => s.id));
  const countryIds = new Set(countries.map((c) => c.id));
  const referenceIds = new Set(references.map((r) => r.id));
  const cited = [
    ...species.flatMap((s) => [...s.referenceIds, s.endemic?.referenceId, s.rare?.referenceId, s.status?.referenceId]),
    ...Object.values(speciesProfiles).flatMap((p) => Object.values(p).flat().map((i) => i.referenceId)),
    ...wonders.map((w) => w.referenceId), ...stories.flatMap((s) => s.paragraphs.map((p) => p.referenceId)),
  ].filter((id): id is string => Boolean(id));
  for (const id of cited) expect(referenceIds.has(id), id).toBe(true);
  for (const r of references) expect(r.url).toMatch(/^https?:\/\//);
  for (const id of [...Object.keys(speciesProfiles), ...Object.keys(speciesHabitats), ...wonders.flatMap((w) => w.speciesIds), ...stories.flatMap((s) => s.speciesIds)]) expect(speciesIds.has(id), id).toBe(true);
  for (const id of Object.keys(wonderHabitats)) expect(wonders.some((w) => w.id === id), id).toBe(true);
  for (const id of [...species.flatMap((s) => s.recordedIn), ...wonders.map((w) => w.countryId), ...stories.flatMap((s) => s.countryIds)]) expect(countryIds.has(id), id).toBe(true);
});

test("every country has species and a natural wonder; Bangladesh has the most", async () => {
  const count = (id: string) => species.filter((s) => s.recordedIn.includes(id)).length;
  for (const c of countries) {
    expect(count(c.id), c.id).toBeGreaterThanOrEqual(3);
    expect(wonders.some((w) => w.countryId === c.id), c.id).toBe(true);
    if (c.id !== "bangladesh") expect(count("bangladesh")).toBeGreaterThan(count(c.id));
  }
  for (const group of ["tree", "plant", "fruit", "flower", "wildlife", "bird", "reptile", "amphibian", "fish", "invertebrate"]) {
    expect(species.some((s) => s.group === group && s.recordedIn.includes("bangladesh")), group).toBe(true);
  }
});

test("new records claim no conservation category, and native only with wording to match", async () => {
  expect(species.filter((s) => s.status).map((s) => s.id).sort()).toEqual(["african-penguin", "komodo-dragon"]);
  for (const s of species.filter((x) => x.endemic)) expect(s.native, s.id).toBe(true);
});

test("Bangladesh page is organised, with working contents links", async ({ page }) => {
  await page.goto("/countries/bangladesh");
  const contents = page.getByRole("navigation", { name: "On this page" });
  for (const title of ["Trees and other plants", "Mammals", "Birds", "Reptiles and amphibians", "Fish and other aquatic animals", "Medicinal plants", "Natural wonders"]) {
    const link = contents.getByRole("link", { name: title, exact: true });
    await expect(link).toBeVisible();
    await expect(page.locator(`[id="${(await link.getAttribute("href"))!.slice(1)}"]`)).toHaveCount(1);
  }
  await expect(page.locator("#symbols")).toContainText("Hilsa");
  await expect(page.locator("#medicinal")).toContainText("not medical advice");
});

test("species pages show the sections their sources support, and no others", async ({ page }) => {
  await page.goto("/species/hoolock-gibbon");
  for (const name of ["Physical characteristics", "Habitat", "Distribution", "Diet", "Life cycle and breeding", "Sources and references", "Related species"]) await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
  for (const name of ["Documented medicinal use", "Major threats"]) await expect(page.getByRole("heading", { name, exact: true })).toHaveCount(0);
  await page.goto("/species/spotted-deer");
  await expect(page.getByText("Nothing has been filled in.", { exact: false })).toBeVisible();
});

test("medicinal use always carries a caution", async ({ page }) => {
  for (const [id, profile] of Object.entries(speciesProfiles)) {
    if (!profile.medicinal) continue;
    await page.goto(`/species/${id}`);
    await expect(page.locator("#medicinal")).toContainText("It is not medical advice");
    await expect(page.locator("#medicinal [data-source]").first()).toBeVisible();
  }
});

test("each category lists exactly its records", async ({ page }) => {
  for (const c of categories) {
    await page.goto(`/categories/${c.id}`);
    if (c.entries.length) await expect(page.locator("main article"), c.id).toHaveCount(c.entries.length);
    else await expect(page.getByText("No verified entries yet")).toBeVisible();
  }
});

for (const [what, query, key] of [
  ["a new Bangladesh species", "Tenualosa", "species:hilsa"],
  ["a new local name", "jatka", "species:hilsa"],
  ["a new wetland", "tanguar", "wonder:tanguar-haor"],
  ["medicinal use", "medicinal plant neem", "species:neem"],
  ["a new story", "swims upriver", "story:hilsa-journey"],
] as const) {
  test(`search finds ${what}`, async ({ page }) => {
    await page.goto(`/search?q=${encodeURIComponent(query)}`);
    await expect(page.locator(`main article[data-key="${key}"]`)).toBeVisible();
  });
}

test("a new record can be saved and appears in the collection", async ({ page }) => {
  await page.goto("/species/hilsa");
  await page.getByRole("button", { name: "Save Hilsa", exact: true }).first().click();
  await page.goto("/my-collection");
  await expect(page.locator('main article[data-key="species:hilsa"]')).toBeVisible();
});

test("every public page has its own title, description, canonical and social tags", async ({ request }) => {
  test.setTimeout(180_000);
  const titles: string[] = [];
  const descriptions: string[] = [];
  for (const path of pages) {
    const html = await (await request.get(path)).text();
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
    expect(title, path).toBeTruthy();
    expect(description, path).toBeTruthy();
    titles.push(title!);
    descriptions.push(description!);
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
    expect(new URL(canonical!).pathname.replace(/\/$/, "") || "/", path).toBe(path);
    for (const tag of ['property="og:title"', 'property="og:description"', 'name="twitter:card"', 'name="twitter:title"']) expect(html, `${path} ${tag}`).toContain(tag);
  }
  expect(titles.filter((t, i) => titles.indexOf(t) !== i)).toEqual([]);
  expect(descriptions.filter((d, i) => descriptions.indexOf(d) !== i)).toEqual([]);
});

test("sitemap lists every public page and not the private ones; robots points to it", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const listed = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]!).pathname.replace(/\/$/, "") || "/");
  expect(listed.sort()).toEqual([...pages].sort());
  expect(await (await request.get("/robots.txt")).text()).toContain("/sitemap.xml");
});

test("structured data is valid and makes no rating claims", async ({ page }) => {
  for (const [path, type] of [["/", "WebSite"], ["/species/hilsa", "BreadcrumbList"], ["/countries/bangladesh", "BreadcrumbList"]] as const) {
    await page.goto(path);
    const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
    const data = blocks.map((b) => JSON.parse(b) as { "@type": string });
    expect(data.map((d) => d["@type"]), path).toContain(type);
    expect(blocks.join()).not.toMatch(/rating|review/i);
  }
});

for (const width of [360, 430, 1024, 1920]) {
  test(`expanded pages fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ["/", "/countries/bangladesh", "/species/lesser-sulphur-crested-cockatoo", "/species/hilsa", "/categories/wildlife", "/categories/medicinal-plants", "/stories/haor-wetlands", "/search"]) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${path} ${width}`).toBeLessThanOrEqual(0);
    }
  });
}

test("home with the larger dataset stays accessible with no console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(errors).toEqual([]);
});

test("reduced motion causes no hydration error on the home page", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(page.getByRole("button", { name: /slideshow/ })).toHaveCount(0);
  expect(errors).toEqual([]);
});
