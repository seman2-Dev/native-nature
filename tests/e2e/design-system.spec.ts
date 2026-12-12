import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "./fixtures";

const widths = [320, 390, 768, 1024, 1440, 1920];

for (const theme of ["light", "dark"] as const) {
  for (const path of ["/", "/design-system"]) {
    test(`${path} has no accessibility violations or console errors (${theme})`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("pageerror", (e) => errors.push(e.message));
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
}

for (const width of widths) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ["/", "/design-system"]) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
}

test("theme choice persists after reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: "Switch colour theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("bookmark toggle and dialog work from the keyboard", async ({ page }) => {
  await page.goto("/design-system");
  const bookmark = page.getByRole("button", { name: "Save Demo flower" });
  await bookmark.press("Enter");
  await expect(bookmark).toHaveAttribute("aria-pressed", "true");

  const opener = page.getByRole("button", { name: "Open dialog" });
  await opener.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(opener).toBeFocused();
});

for (const theme of ["light", "dark"] as const) {
  for (const [opener, role] of [["Open dialog", "dialog"], ["Open side panel", "dialog"], ["Conservation status", "listbox"]] as const) {
    test(`open state "${opener}" is accessible (${theme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      await page.goto("/design-system");
      await page.getByRole(role === "listbox" ? "combobox" : "button", { name: opener }).click();
      await expect(page.getByRole(role)).toBeVisible();
      // Radix hides the rest of the page while open, so scan the overlay itself.
      const { violations } = await new AxeBuilder({ page }).include(`[role="${role}"]`).analyze();
      expect(violations.map((v) => v.id)).toEqual([]);
    });
  }
}

test("every sample species and collection is visibly marked as demo data", async ({ page }) => {
  await page.goto("/design-system");
  await expect(page.getByText("below are demo data, not real information")).toBeVisible();
  const cards = page.locator("article");
  await expect(cards).toHaveCount(8);
  for (const card of await cards.all()) {
    await expect(card.locator("[data-demo]")).toBeVisible();
  }
  await expect(page.locator("aside [data-demo]")).toBeVisible();
});
