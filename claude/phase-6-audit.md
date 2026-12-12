# NativeNature: Phase 6 audit (state at the end of Phase 5, 5 December 2026)

## Baseline
TypeScript, ESLint, build (51 pages), `npm audit` (0) and 186 of 186 browser tests passed on a copy of the Phase 5 package.
Git: there is no repository, so there is no status or commit to report (none will be created until a repository URL is given).

## Architecture
Static Next.js 16 App Router, React 19, TypeScript strict, Tailwind 4. Data in `src/data/`, one search catalog (`src/lib/catalog.ts`),
shared explorer for search, categories and collection, LocalStorage collection. No backend.

## Content inventory
15 species, 9 natural wonders, 4 stories, 33 references, 47 detail statements, 12 categories, 8 countries.
Species per country: Bangladesh 6, India 5, Japan 2, Nepal 2, Brazil 1, Australia 1, Indonesia 1, South Africa 1.

## Data quality
- Very thin coverage; medicinal-plants and rare-plants categories empty.
- Only two species with an IUCN category.
- No way to record endemic, rare, medicinal or cultivated as separate facts.
- Source pages were read through a summarising tool, not in full.

## Missing or incomplete pages
- No `/countries`, `/species`, `/endangered`, `/stories` index pages and no `/explore/map` (all in the original brief). Not part of Phase 6; no routes added.
- Species pages lacked physical, diet, life cycle, facts, medicinal and cultivation sections.

## UI and UX
- Country pages had no in-page contents and mixed mammals with birds.

## Accessibility
- Automated checks passed. No screen-reader or manual WCAG audit had been done.
- Found during Phase 6: the home slider caused a hydration error with reduced motion switched on (present since Phase 3, not caught by earlier tests).

## SEO
- No Twitter metadata, no structured data; the home page had no page-level Open Graph tags.

## Images and attribution
- 30 photo records with credit and licence; no files in the package; many records have no photo.
- Shared image folders from the Phase 6 layout did not all exist.

## Must not break
Home sections and slider, detail pages, search and suggestions, filters, sorting, URL state, collection and its storage format,
themes, mobile navigation, loading, empty, error and not-found states, image fallback and credits.
