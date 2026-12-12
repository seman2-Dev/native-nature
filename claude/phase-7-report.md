# NativeNature Phase 7 report: final visual, media integration and release preparation

Date: 8 December 2026. Status: **delivered for your review. Not declared production-ready.** Photographs have not been supplied, no real photograph has ever been seen in a browser by me, and a manual browser review is still needed.

## 1. Initial audit
Measured on the working copy (identical to the Phase 6.1 ZIP): typecheck pass, lint pass (0 warnings), build pass (20 routes), Playwright 349 passed / 0 failed / 0 skipped. Nine issues were listed in `claude/phase-7-audit.md`; status below.

| # | Issue | Status |
|---|---|---|
| 1 | Clipped card titles | Fixed, tested at 6 widths |
| 2 | No photo files | **Open, needs you** |
| 3 | Image records lacked IDs and verification | Fixed |
| 4 | No per-species image report | Added |
| 5 | Names unchecked | 11 of 73 checked |
| 6 | No default social image | Added |
| 7 | Map shapes mouse-only | Keyboard access added |
| 8 | Plain listing pages | Shared header added |
| 9 | Chromium only | Unchanged, stated |

## 2. Visual improvements
Shared `PageHeader` (breadcrumb, title, lead, fact pills) on /countries, /species, /stories, /endangered, /search, /my-collection and /explore/map. Country card header no longer clips names (flag plus wrapping title). Category grid is 3 columns at lg and 4 at xl; categories with more than 8 entries link to "Browse all N entries". Image placeholders are shorter on phones. The existing palette and type were kept. Only the screenshots in the package were looked at, and they use a stub image (flat colour in photo areas), so the look of real photography is **not assessed**. Detail-page redesign was not done; they were reviewed through tests and screenshots only.

## 3. Routes reviewed
All 20 routes build; every species, country, category, story and wonder detail page passes axe in light mode in the existing tests, and the reworked pages pass axe and console checks in light and dark. Breadcrumb links on detail pages still point to home anchors because an existing test expects that.

## 4. Image workflow changes
Existing records were extended, not replaced: `relatedContentIds`, `verification` (not-checked / source-page-checked / verified-by-user), `verificationNote`, `verifiedOn`. No URL was changed or invented; `imgbbUrl` is empty everywhere. `npm run images:import` merges your edits from `IMAGE_MANIFEST.csv` and refuses invalid rows (non-ImgBB URL, missing alt, credit, licence or source). A species or wonder with no photo falls back to a related record only when it has a hosted URL or a downloaded file. `IMAGES.md` has the 8 steps. Folders under `public/images/` (countries, species, categories, stories, wonders, shared) exist. No ImgBB API, key or upload code exists.

## 5. Image inventory
30 records; 18 had their Pexels source page reopened in Phase 6.1 (title, place, creator, licence label compared); 12 not checked. 0 files downloaded (hosts are blocked here), 0 hosted URLs. Of 73 species, 10 have an image record and 63 show a placeholder. Full table: `claude/phase-7-species-image-report.md` and `IMAGE_STATUS_SPECIES.csv`.

## 6. Content verification changes
Keora and white water lily became native (Kew POWO). Nothing else in species data changed. Details in `claude/phase-7-data-review.md`.

## 7. Taxonomic review
11 species checked against GBIF, POWO, Reptile Database, Mammal Diversity Database, Amphibian Species of the World and the Bangladesh Forest Department. Five accepted, four with a preferred other name (hoolock gibbon, Russell's viper, spotted deer, green frog), two unresolved (rock python, goran). Shown on each species page as "Name check". No IUCN category added. The national Red List "NT" for sundari is labelled national. The 62 other species were not cross-checked.

## 8. Map improvements
Shapes are focusable buttons with names, Enter/Space selection and `aria-pressed`; selected country has a thicker outline as well as colour; the country list is the fallback. Nothing is derived from coordinates and no counts or density were added. Tested with the keyboard.

## 9. SEO changes
Every page gets a unique title and description, canonical path, Open Graph and Twitter `summary_large_image` metadata. Pages without a photo use a generated 1200x630 card (`/opengraph-image`, text only). Sitemap (111 URLs), robots.txt (disallows /design-system only) and BreadcrumbList JSON-LD on listing pages are in place. **Set `NEXT_PUBLIC_SITE_URL`** to your domain; the build used localhost. No structured data claims beyond breadcrumbs were added.

## 10. Accessibility changes
Map keyboard access; SVG exposed as a group of buttons (fixed an axe nested-interactive finding); wrapping titles. Axe passed on the reworked pages in light and dark. **Not done:** screen-reader testing, real-device touch testing, and a manual contrast review beyond axe.

## 11. Performance changes
No dependencies were added (19 runtime, `npm audit --omit=dev` found 0 vulnerabilities). 24 client components, unchanged in count; the new header and listing pages are server components. No Lighthouse or real-device measurement was made, so no performance claim is made. The hero uses Framer Motion; Swiper and GSAP from the original brief are not used.

## 12. Files
Added: `src/app/opengraph-image.tsx`, `src/components/layout/page-header.tsx`, `src/data/taxonomy.ts`, `scripts/image-import.mjs`, `scripts/image-report.mjs`, `tests/e2e/phase7.spec.ts`, `IMAGE_STATUS_SPECIES.csv`, `claude/phase-7-*.md`. Modified: listing and species pages, home category/country components, world map, photo, seo, images/species/wonders/categories/references data, images.json, scripts, `tsconfig.json` (`allowImportingTsExtensions`, so the Node audit scripts can load data files), package.json, README, IMAGES.md, IMAGE_MANIFEST.csv, DATA_AUDIT.md, content-sources doc, test files below.

## 13. Test results
| Check | Result |
|---|---|
| TypeScript | pass |
| ESLint (0 warnings) | pass |
| Production build | pass |
| Playwright, Chromium | **371 passed, 0 failed, 0 skipped** (349 baseline + 22 new) |
| `npm audit --omit=dev` | 0 vulnerabilities |
New tests cover image-record integrity, the CSV import (accept and reject), fallback on missing and failed images, name-check display, map keyboard use, default social image, listing metadata, 6 widths from 320 to 1920 px, clipped titles, and axe plus console cleanliness. Existing tests were not deleted or loosened; three were adjusted for stated reasons (`claude/phase-6.1-test-review.md`, Phase 7 addendum). One full run first showed 1 failure (the map test, ambiguous button name); it was fixed and the final full run passed. Chromium only.

**Fresh-extraction verification (npm ci, typecheck, lint, build all passed):** the first two full runs on the extracted copy each had one failure in `detail.spec.ts` "categories list exactly the verified entries..." (370 passed, 1 failed). That test passes alone and passed in three later runs of the file (220/220 each) and in the working-copy full run. I did not capture the failure message, so the cause is **unconfirmed**; leftover server processes from my screenshot step may have interfered, but I cannot show that. Treat it as a possible intermittent test. Please run `npm run test:e2e` on your machine and tell me if it recurs.

## 14. Remaining limitations
No real photographs. Source-page checks are not the same as seeing the photo. 62 species names unchecked; two unresolved. Only two IUCN categories. Coverage is uneven (Bangladesh most detailed). Detail pages were not redesigned. Not tested: Safari, Firefox, real devices, screen readers, performance. Screenshots use a stub image.

## 15. Actions still required from you
1. Choose, download and check licences for photos; upload to ImgBB yourself; fill `IMAGE_MANIFEST.csv`; run `npm run images:import`.
2. Set `NEXT_PUBLIC_SITE_URL` before deploying.
3. Decide whether to show accepted scientific names instead of the cited ones, and resolve the items in the data review.
4. Review the site in your own browsers and on a phone, and with a screen reader if accessibility matters to you.
5. Provide the repository URL when you want Git set up (nothing has been initialised).
