# NativeNature Phase 7 audit (7 December 2026)

## Baseline (measured on the working copy, not taken from earlier reports)

| Check | Result |
|---|---|
| Working copy vs `native-nature-phase-6.1.zip` | Identical (`diff -r`, excluding `node_modules`, `.next`, build artefacts) |
| `npm run typecheck` | pass |
| `npm run lint` (0 warnings) | pass |
| `npm run build` | pass; 20 routes, 5 listing pages static |
| Playwright, Chromium | **349 passed, 0 failed, 0 skipped** |

Project facts: Next 16.5.0, React 19.3.1, Tailwind 4.3.5, 24 client components, 19 runtime dependencies (no Swiper or GSAP; the hero uses Framer Motion), 73 species, 8 countries, 17 wonders, 8 stories, 51 references, 30 image records (Pexels page URLs, no files downloaded, `imgbbUrl` empty on all).

## Release-readiness issues found

| # | Issue | Evidence | Plan |
|---|---|---|---|
| 1 | Country and category card titles are clipped by the Save button ("Banglad", "Australi", "Endangere") on the desktop homepage | Phase 6.1 screenshots | Fix card header layout |
| 2 | No photo files exist; every photo points at a Pexels page URL and has never been seen in a browser | `public/images/*` empty; manifest | Keep placeholders; build the user-run workflow and a per-species report |
| 3 | Image records lack related-content IDs and a verification status | `src/data/images.json` | Extend the existing records; no second config |
| 4 | No species-by-species image report | none | Generate from data |
| 5 | Scientific names not checked against an authority; some source names are synonyms | Phase 6.1 limits | Review and record accepted names |
| 6 | No default social-sharing image; pages without a photo have no `og:image` | `src/lib/seo.ts` | Add a generated default |
| 7 | Map: shapes are mouse-only (the button list is the keyboard path); selection state is colour only | `world-map.tsx` | Add keyboard access and a non-colour selected cue |
| 8 | Listing pages are plain (title and paragraph only) | Phase 6.1 | Add a shared page header and counts |
| 9 | Only Chromium tested; no real photographs viewed | Phase 6.1 | Stated as a limit |

## What I did not assume

The Phase 6 and 6.1 reports were read, but nothing in them was taken as proof of the current state; the table above comes from this session's runs.
