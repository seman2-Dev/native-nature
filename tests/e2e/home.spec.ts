import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";
import { sections } from "../../src/config/navigation";
import { countries } from "../../src/data/countries";
import { getReference } from "../../src/data/references";
import { species } from "../../src/data/species";
import photos from "../../src/data/images.json" with { type: "json" };

test("home shows every section, the official name and no demo content", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/^NativeNature/);
  for (const id of [...sections.map((s) => s.id), "newsletter"]) await expect(page.locator(`#${id}`)).toBeVisible();
  await expect(page.locator("[data-demo]")).toHaveCount(0);
  await expect(page.locator("#countries article")).toHaveCount(8);
  await expect(page.locator("#countries li[id^=country-]").first()).toHaveAttribute("id", "country-bangladesh");
});

test("every factual card carries a source link", async ({ page }) => {
  await page.goto("/");
  for (const card of await page.locator("#endangered article, #endangered [data-awaiting], #wonders li").all()) expect(await card.locator("[data-source]").count()).toBeGreaterThan(0);
  for (const card of await page.locator("#countries article").all()) {
    if ((await card.getByText("None listed yet.").count()) === 0) expect(await card.locator("[data-source]").count()).toBeGreaterThan(0);
  }
});

test("internal links and anchors resolve", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of ["/", "/about", "/privacy", "/terms"]) {
    await page.goto(path);
    for (const href of await page.locator("a[href^='/']").evaluateAll((els) => els.map((e) => e.getAttribute("href")!))) seen.add(href);
  }
  for (const href of seen) {
    const [path, hash] = href.split("#");
    expect((await request.get(path || "/")).status(), href).toBe(200);
    if (hash) {
      await page.goto(path || "/");
      await expect(page.locator(`[id="${hash}"]`), href).toHaveCount(1);
    }
  }
  for (const file of ["/sitemap.xml", "/robots.txt", "/flags/bd.svg"]) expect((await request.get(file)).status(), file).toBe(200);
});

test("desktop navigation jumps to a section and marks it", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const link = page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Endangered" });
  await link.click();
  await expect(page.locator("#endangered")).toBeInViewport();
  await expect(link).toHaveAttribute("aria-current", "location");
});

test("mobile menu opens, navigates and closes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/about");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Map" }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(page).toHaveURL(/#map$/);
});

test("slider changes with controls and can be paused", async ({ page }) => {
  await page.goto("/");
  const hero = page.getByRole("region", { name: "Highlights" });
  await hero.getByRole("button", { name: "Pause slideshow" }).click();
  await hero.getByRole("button", { name: "Next slide" }).click();
  await expect(hero.getByRole("heading", { name: "Explore the fruits of every nation" })).toBeVisible();
  await hero.getByRole("button", { name: "Previous slide" }).click();
  await expect(hero.getByRole("heading", { name: "Discover Earth's hidden flowers" })).toBeVisible();
});

test("slider does not offer autoplay with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("button", { name: /slideshow/ })).toHaveCount(0);
});

test("map selection works from the list and the shapes", async ({ page }) => {
  await page.goto("/");
  const map = page.locator("#map");
  // Shapes are keyboard buttons too since Phase 7, so the list is addressed explicitly.
  await map.getByRole("list", { name: "Choose a country" }).getByRole("button", { name: "Australia" }).click();
  await expect(map.getByRole("heading", { name: "Australia" })).toBeVisible();
  await expect(map.getByText("Wollemi pine")).toBeVisible();
  await map.locator("path[data-country='brazil']").dispatchEvent("click");
  await expect(map.getByRole("heading", { name: "Brazil" })).toBeVisible();
});

test("story opens in a reading dialog with sources and is accessible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Read story: A grove found in 1994" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.locator("[data-source]").first()).toBeVisible();
  expect((await new AxeBuilder({ page }).include("[role=dialog]").analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("newsletter validates and never claims to subscribe", async ({ page }) => {
  const outgoing: string[] = [];
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  page.on("request", (r) => r.method() !== "GET" && outgoing.push(r.url()));
  const form = page.locator("#newsletter");
  await form.getByLabel("Email address").fill("not-an-email");
  await form.getByRole("button", { name: "Try the demo" }).click();
  await expect(form.getByRole("alert")).toContainText("name@example.com");
  await form.getByLabel("Email address").fill("reader@example.com");
  await form.getByRole("button", { name: "Try the demo" }).click();
  await expect(page.getByText("nothing was sent or saved")).toBeVisible();
  expect(outgoing).toEqual([]);
});

for (const path of ["/about", "/privacy", "/terms"]) {
  test(`${path} is accessible`, async ({ page }) => {
    await page.goto(path);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test("a category appears only with an IUCN or institutional source", async () => {
  for (const s of species.filter((x) => x.status)) expect(["primary", "institution"], s.id).toContain(getReference(s.status!.referenceId).level);
});

test("symbols marked official or reference rest on a matching source", async () => {
  for (const symbol of countries.flatMap((c) => c.symbols)) {
    const { level } = getReference(symbol.referenceId);
    expect(level, symbol.name).toBe({ official: "primary", reference: "institution", unverified: "secondary" }[symbol.basis]);
  }
});

test("awaiting species show no conservation category", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#endangered article")).toHaveCount(2);
  await expect(page.locator("[data-awaiting]")).toHaveCount(5);
  for (const row of await page.locator("[data-awaiting]").all()) await expect(row).not.toContainText(/\b(EN|CR|VU)\b/);
});

test("every photo has a complete record and a visible credit", async ({ page }) => {
  for (const p of photos) {
    for (const value of [p.credit, p.alt, p.caption, p.license, p.country, p.category, p.localPath]) expect(value, p.id).toBeTruthy();
    expect(p.sourceUrl).toMatch(/^https:\/\/www\.pexels\.com\/photo\//);
    expect(p.originalUrl).toMatch(/^https:\/\/images\.pexels\.com\/photos\//);
  }
  await page.goto("/");
  await expect(page.locator("#endangered figcaption")).toHaveCount(2);
  await expect(page.locator("#wonders figcaption")).toContainText("Md.Omar Faruk Hemal");
  await expect(page.getByRole("region", { name: "Highlights" }).getByRole("link", { name: "Debabrata Mukherjee" })).toBeVisible();
});

test("failed photos fall back without breaking the layout", async ({ page }) => {
  await page.route("**/_next/image**", (route) => route.abort());
  await page.goto("/");
  await expect(page.getByText("Illustration, not a photograph")).toBeVisible();
  await page.locator("#wonders").scrollIntoViewIfNeeded();
  await expect(page.locator("#wonders").getByText("Photo not available")).toHaveCount(3);
});

test("country sources are collapsed until asked for", async ({ page }) => {
  await page.goto("/");
  const card = page.locator("#country-bangladesh");
  await expect(card.locator("[data-source]").first()).toBeHidden();
  await card.getByText(/^Sources \(\d+\)$/).click();
  await expect(card.locator("[data-source]").first()).toBeVisible();
});
