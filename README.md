# NativeNature

Discover the Natural Heritage of Every Nation.


A frontend-only biodiversity and natural heritage encyclopedia covering eight countries:
Bangladesh, Japan, India, Brazil, Australia, Indonesia, Nepal and South Africa.

**Status:** Phase 8 (image acquisition preparation; **no photographs could be downloaded**, see `claude/phase-8-report.md`) on top of Phase 7.1. Phase 7.1 (test stability and release verification) delivered on top of Phase 7. Phase 7 delivered for review (visual consistency, image workflow, taxonomic review, map keyboard access, SEO, tests). It is **not** declared production-ready: photographs are still to be supplied by the owner and a manual browser review is pending. See `claude/phase-7-report.md`.

## Features

- Country, species, category and story pages; natural wonders
- Listing pages for countries, species, endangered species and stories, and a full world-map page (`/explore/map`) with a country list as the fallback
- Search with suggestions, combined filters, sorting, shareable addresses
- My Nature Collection, saved in the browser
- Light and dark themes, responsive layout, reduced-motion support
- A source link on factual content; page metadata, sitemap and structured data

## Technology

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, Radix UI, Framer Motion,
React Hook Form with Zod, Sonner, d3-geo, Playwright with axe-core.

## Requirements

- Node.js 20.19+, 22.13+ or 24+ (check with `node -v`). Built and tested on Node 22.
- npm (comes with Node).
- An internet connection for the first install.

## Install

Unzip the package, open a terminal in the `native-nature` folder, then run:

```bash
npm ci
```

`npm ci` installs the exact versions in `package-lock.json`.

Optional: to set the public site address, copy `.env.example` to `.env.local`.
The app runs without it. No API keys are needed.

```bash
cp .env.example .env.local          # macOS, Linux, PowerShell
copy .env.example .env.local        # Windows Command Prompt
```

## Run

```bash
npm run dev
```

Open <http://localhost:3000> (homepage) and
<http://localhost:3000/design-system> (design system preview).
Stop the server with Ctrl+C.

To run the production version:

```bash
npm run build
npm start
```

## Test the design system by hand

On `/design-system`:

1. Use the sun/moon button in the header, then reload. The theme should stay.
2. Narrow the window to phone width. Nothing should scroll sideways.
3. Press Tab from the top of the page. A "Skip to content" link appears first, and each control shows a focus outline.
4. Open the dialog, side panel and dropdowns. Escape should close each one.
5. Press a bookmark button. It turns yellow. These preview buttons are demos and are not saved.
6. Press "Show notification".

The filters on this preview page are layout only. The working ones are on `/search`.

## Search, filters and sorting

- Search from the header button on any page, or on `/search`.
- It covers countries, species, natural wonders, stories and categories: names, scientific
  and local names, descriptions and keywords. Matching ignores case and Latin accents, accepts
  parts of words, and needs every word you type. It is not typo-tolerant.
- Suggestions: Up and Down arrows to choose, Enter to open, Escape to close, Escape again to clear.
- Filters combine (all must match). Each can be removed on its own, or use "Clear all".
  Only values that exist in the data are offered.
- Sort: best match or collection order, A to Z, Z to A. There is no "recently added" sort
  because the records carry no reliable dates.
- The address holds the view: `q`, `type`, `country`, `habitat`, `status`, `kind`, `has`, `sort`.
  Unknown values are ignored.

Code: `src/lib/catalog.ts` (one list of everything), `search.ts`, `filters.ts`, and
`src/components/discovery/`. Habitat tags are in `src/data/habitats.ts`.

## My Nature Collection

Use any bookmark button, then open `/my-collection` to search, filter, sort, remove or clear.
No account is used. Data stays in this browser, under the LocalStorage key `native-nature:collection`:

```json
{ "version": 1, "items": ["country:japan", "species:komodo-dragon"] }
```

- Items are `type:id` (`country`, `species`, `category`, `wonder`, `story`). Keep ids stable.
- Unreadable, unknown or duplicate entries are skipped, the page says so, and the next save tidies them.
- If the browser blocks storage, saves last only for the visit and a message says so.
- Open tabs stay in step. Clearing browser data removes the collection.

Code: `src/lib/collection-store.ts`, `src/hooks/use-collection.ts`, `src/components/collection/`.

## Automated checks

```bash
npm run typecheck
npm run lint
npm run build                       # required before the browser tests
npx playwright install chromium     # first time only
npm run test:e2e
```

Expected: all tests pass (see the count the run prints). They stub photo loading, so they do not need Pexels. They use port 3100, so keep it free.
On Linux you may need `npx playwright install --with-deps chromium`.

## Content data architecture

| File | Holds |
|---|---|
| `countries.ts` | introductions and national symbols |
| `species.ts` | one record per species: names, group, countries, native, endemic, rare, status |
| `species-profiles.ts` | cited detail statements; a page shows only the sections that exist |
| `habitats.ts` | habitat filter tags |
| `wonders.ts`, `stories.ts`, `categories.ts` | places, articles, category entries |
| `references.ts` | every source |

"Native", "endemic", "rare", "cultivated" and "national symbol" are separate facts. None implies another.
Keep ids stable: they are page addresses and saved-collection keys.
After editing data run `npm run audit` and `npm run sources` (writes `claude/phase-6-content-sources.md`).

## Content and sources

Real content lives in `src/data/` (`countries`, `species`, `wonders`, `stories`,
`categories`), and every source is listed in `src/data/references.ts` and on `/about`.
Add a reference before adding a fact. A conservation category appears only where IUCN, or a
museum reporting IUCN, was read; the Red List species pages themselves were not checked.

`src/data/demo/` is invented sample data, used only by `/design-system`.

## Photographs

If you already downloaded photos into an earlier copy of the project, copy its
`public/images/` folder into this one, then run the download script: it skips files
that exist and records them again. Carry over any edits you made to `src/data/images.json`.

**The package contains no photo files.** Download them on your own machine:

```bash
bash scripts/download-images.sh      # or: npm run images:download
npm run build                        # rebuild afterwards
```

The script saves 30 Pexels photos into `public/images/countries/<country>/<type>/`. For each
one it checks the HTTP response, the file type, that every pixel decodes, and the size; it
resizes to at most 1920 px wide and records the result in `src/data/images.json`.
Failures are listed and the script exits with an error. Run it again to retry only the
missing files (`--force` fetches all again).

- `IMAGES.md`: country summary, downloaded and failed lists, caveats.
- `IMAGE_MANIFEST.csv` and `src/data/images.json`: full records.

Open each photo before publishing. They were chosen from their page descriptions.
Until a file is downloaded, the site requests the original from Pexels; if that fails,
a labelled placeholder is shown.

### Folders, attribution and licensing

Photos sit in `public/images/countries/<country>/<type>/`; `species`, `categories`, `stories`,
`wonders` and `shared` are reserved and empty. Each record keeps alt text, subject, creator,
source page, licence, local path, hosted URL and download status. All 30 selected photos are under
the Pexels License. Add a photo only if it shows that exact species or place.

### ImgBB later (manual)

Upload the files yourself on the ImgBB website, then:

Paste each ImgBB address into `imgbbUrl` in `src/data/images.json`, then run
`npm run images:manifest` and rebuild. `src/data/images.ts` is the one place that picks the
URL: `imgbbUrl` first, then `src`. No ImgBB API or key is used.

## Pages

| Route | Count |
|---|---|
| `/countries`, `/species`, `/endangered`, `/stories` | 4 listing pages, using the same search, filters and sorting |
| `/explore/map` | 1 (map and country list) |
| `/countries/[countrySlug]` | 8 |
| `/species/[speciesSlug]` | one per record in `src/data/species.ts` |
| `/categories/[categorySlug]` | 12 |
| `/stories/[storySlug]` | 8 |
| `/search` | 1 |
| `/my-collection` | 1 (not indexed by search engines) |

Unknown slugs return a 404. Facts and sources are audited in `DATA_AUDIT.md`.
After editing data, run `npm run audit`.

## Brand name

The displayed name, tagline and description are set in `src/config/site.ts`.
The folder name, the `name` field in `package.json` (and `package-lock.json`)
and this README's heading are separate and would be renamed by hand.

## Structure

```
src/app/           pages, dynamic routes, layout, global styles
src/components/    ui (shadcn-style), shared, layout, providers
src/config/        brand settings
src/data/          sourced content (demo/ is preview-only)
src/hooks/         browser-state hooks
src/lib/ src/types/  catalog, search, filters, collection storage
public/images/     downloaded photos, by country
scripts/           image download, manifest, audit and source-list scripts
claude/            Phase 6, 6.1 and 7 audits, reports, source list, content verification and test review
tests/e2e/         Playwright tests
```

## Production configuration

Set `NEXT_PUBLIC_SITE_URL` to your public address (for example `https://www.example.com`, a placeholder: this project does not choose a domain) in your host's environment **before the build**, because the value is read at build time. It drives `metadataBase`, canonical URLs, Open Graph URLs, `sitemap.xml` and the `Sitemap:` line in `robots.txt`. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used if the variable is not set. Invalid values are ignored. If nothing is configured, URLs point at `http://localhost:3000` and a production build prints a warning; do not deploy that build. Local development and the test suite need no variable.

## Phase 8 notes (images)

`npm run images:download` fetches only records whose source page was checked (`--country=`, `--category=`, `--dry-run`, `--force`, `--include-unchecked`). `npm run images:imgbb` regenerates `IMGBB_UPLOAD_MANIFEST.csv` and `IMGBB_UPLOAD_GUIDE.md` for your manual ImgBB uploads. No ImgBB API or key is used.

## Phase 7.1 notes

- The `loading.tsx` skeletons of the four dynamic routes were removed: they made Next stream the page content behind a skeleton, so it could arrive after the browser's `load` event (cause of an intermittent test failure). See `claude/phase-7.1-test-review.md`.
- `NEXT_PUBLIC_SITE_URL` is validated and normalised (`src/lib/site-url.ts`); a production build warns if it is missing.

## Phase 7 additions

- `npm run images:report` writes `IMAGE_STATUS_SPECIES.csv` and `claude/phase-7-species-image-report.md` (status of all 73 species).
- `npm run images:import` merges the editable columns of `IMAGE_MANIFEST.csv` into `src/data/images.json` and refuses invalid rows (non-ImgBB URL, missing alt, credit, licence or source). The 8-step workflow is in `IMAGES.md`. There is no ImgBB API call anywhere; uploads stay manual.
- Species pages show a "Name check" row from `src/data/taxonomy.ts` (11 species cross-checked). See `claude/phase-7-data-review.md`.
- Map shapes are keyboard buttons (Tab, Enter or Space); the country list remains the fallback.
- A default 1200x630 social card is generated at `/opengraph-image`. See "Production configuration" for `NEXT_PUBLIC_SITE_URL`.
- Shared `PageHeader` on the listing pages, map, search and collection pages.

## Known limitations

- Photos are not included, and many records have no photo selected.
- Sources were read as summaries; confirm each against its page before publishing. Links were not all rechecked.
- Only the African penguin and Komodo dragon have an IUCN category.
- Coverage is uneven: Bangladesh is far more detailed than the other countries.
- Scientific names follow the cited source. Eleven were cross-checked against GBIF, POWO and similar in Phase 7; four differ from the accepted name and two are unresolved. The rest were not checked. Eighteen of 30 photo source pages were reopened in Phase 6.1. See `claude/phase-6.1-content-verification.md` and `IMAGES.md`.
- The map shows only the eight listed countries. No geographical or conservation data is derived from map position.
- Tested in Chromium only. Not tested: Safari, Firefox, real devices, screen readers, performance measurement.

## Move into your GitHub repository

From inside the `native-nature` folder, for an empty repository:

```bash
git init -b main
git add .
git commit -m "Phase 7: visual, image workflow, taxonomy review"
git remote add origin <your-repository-url>
git push -u origin main
```

If the repository already has commits, clone it, copy these files into the clone,
check `git status`, then commit and push.
