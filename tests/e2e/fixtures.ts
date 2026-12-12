import { test as base } from "@playwright/test";

export { expect } from "@playwright/test";

const pixel = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");

/** Photos are stubbed so tests do not depend on an outside image host. */
export const test = base.extend({
  page: async ({ page }, provide) => {
    await page.route("**/_next/image**", (route) => route.fulfill({ contentType: "image/png", body: pixel }));
    await provide(page);
  },
});
