# NativeNature: Phase 6 report (5 December 2026)

Status: Phase 6 complete within the limits below. Phase 7 not started.

## 1. Initial audit
See `claude/phase-6-audit.md`. Main points: 15 species, two empty categories, uneven coverage, limited species page sections, thin social metadata.

## 2. Implemented
- Large content expansion, Bangladesh first.
- Species pages: physical characteristics, diet, life cycle, interesting facts, medicinal use (with caution), cultivation, endemic and rare; empty sections hidden.
- Country pages: "On this page" links; separate mammals, birds, reptiles and amphibians, aquatic animals, medicinal and endemic sections.
- New species groups: plant, reptile, amphibian, fish, invertebrate. National fish added as a symbol type.
- SEO and image documentation updates.

## 3. New content
| | Before | After |
|---|---|---|
| Species | 15 | 73 |
| Natural wonders | 9 | 17 |
| Stories | 4 | 8 |
| References | 33 | 51 |
| Detail statements | 47 | 120 |

New wonders: Tanguar Haor, Western Ghats, Shiretoko, Pantanal, Great Barrier Reef, Tropical Rainforest Heritage of Sumatra, Sagarmatha, iSimangaliso.
New stories: "Hilsa swims upriver", "Where the land becomes a lake", "The Western Ghats' own species", "Fire and dams in the Pantanal".
Every species record is listed in `claude/phase-6-content-sources.md`.

## 4. Countries and categories
| Country | Species | Wonders | Stories |
|---|---|---|---|
| Bangladesh | 6 to 33 | 2 | 3 |
| India | 5 to 10 | 2 | 1 |
| Brazil | 1 to 10 | 2 | 1 |
| Indonesia | 1 to 9 | 2 | 1 |
| Japan | 2 to 5 | 2 | 0 |
| Nepal | 2 to 4 | 2 | 0 |
| Australia | 1 to 3 | 3 | 1 |
| South Africa | 1 to 3 | 2 | 1 |

Categories: plants 6 to 19, trees 3 to 10, wildlife 6 to 46, birds 3 to 8, flowers 2 to 4, fruits 1 to 2, medicinal plants 0 to 4, rare plants 0 to 1.
14 species are marked native, 6 endemic, 4 rare, each only where a source says so. 20 have no scientific name because the source read did not give one.

## 5. Data sources
Banglapedia, University of Chittagong (Medicinal Plants of Bangladesh), Ramsar Sites Information Service, UNESCO, IUCN World Heritage Outlook, Queensland Government, South African History Online (secondary), plus earlier sources.
Checks made: scientific names, "native" wording and figures in new species statements were compared with the saved text of the pages read. Two spellings differ from the source on purpose (tiger fern, giant otter). That comparison could not be repeated for earlier sources whose text was not saved.

## 6. UI and UX
Contents links on country pages, clearer grouping, better placeholder proportions for species without photos, an honest note where only a record exists. The design system is unchanged; no broad visual redesign.

## 7. Accessibility
Fixed a hydration error on the home page with reduced motion on. Automated axe checks pass in light and dark. No manual screen-reader or WCAG audit.

## 8. SEO
Unique titles and descriptions on every public page, canonical URLs, Open Graph and Twitter tags, WebSite and BreadcrumbList structured data (no ratings), sitemap listing every public page. Set `NEXT_PUBLIC_SITE_URL` before deploying.

## 9. Performance
No new runtime dependencies. Pages stay statically generated; contents links and structured data add no client JavaScript. Speed was not measured.

## 10. Files
Added: `claude/` (3 documents), `scripts/sources-doc.mjs`, `src/components/shared/json-ld.tsx`, `src/hooks/use-media-query.ts`, `tests/e2e/phase6.spec.ts`, `public/images/categories/`, `public/images/wonders/`.
Modified: README, DATA_AUDIT, IMAGES, IMAGE_MANIFEST, package.json (one script); audit and image-manifest scripts; data files and types; about, country, species, home, search, collection, privacy and terms pages; featured countries, hero slider, wonders, map preview and breadcrumb components; catalog, lookup and seo helpers; two test files.
Removed: nothing.

## 11. Test results
TypeScript strict: no errors. ESLint (zero warnings): clean. Build: 113 static pages. `npm audit`: 0 vulnerabilities. Playwright (Chromium): 332 passed, 0 failed.
This includes the earlier 186 and 146 new cases (many are generated per new page).

**Changes to four earlier tests.** They counted the old dataset and failed once content was added. Expected values now come from the data; none was deleted or skipped.
1. Empty categories: was "medicinal-plants and rare-plants are empty"; now every category shows the empty message exactly when it has no entries. Because no category is empty now, the message itself is no longer seen on a category page by this test.
2. Wildlife filtered to Indonesia: was exactly 1; now the number in the data (7), still checked to be more than none and fewer than all.
3. "Available content" filter: was "nothing" giving 2; that option no longer exists, so it filters by natural wonders and checks the data count.
4. Wildlife page with `?country=indonesia`: was 1; now the number in the data.

## 12. Known limitations
- No photo files in the package; 63 of 73 species have no photo selected.
- Sources were read as summaries. Confirm wording before publishing. Not every link was rechecked.
- No new IUCN categories: Red List species pages could not be read, so the endangered spotlight is unchanged.
- No dedicated climate or geography sections: not enough read sources to fill them.
- "Rare" and "medicinal" coverage is small.
- National tree of Bangladesh, and India's national flower and tree, remain unlisted.
- Missing from the original brief: index pages for countries, species, endangered species and stories; full map page.
- Safari, Firefox, real devices, screen readers and performance untested. No git or deployment.

## 13. Run it
```bash
npm ci
bash scripts/download-images.sh     # photos; needs access to images.pexels.com
npm run typecheck && npm run lint && npm run build
npx playwright install chromium     # first time only
npm run test:e2e
npm start                           # http://localhost:3000
```
If you already downloaded photos, copy your `public/images/` folder in first and carry over any edits to `src/data/images.json`.

## 14. Recommended next steps (not started)
1. Check facts against the source pages and look at each photo.
2. Phase 7 quality assurance, including Firefox, Safari, a real phone and performance.
3. Decide whether to add the missing index and map pages.
4. Supply ImgBB URLs and the repository URL when ready.
