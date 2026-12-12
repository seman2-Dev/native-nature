# NativeNature Phase 8 report: image acquisition and media preparation

Date: 11 December 2026. **Outcome in one line: no photographs were acquired.** The build environment's network settings block every image host, so this phase delivers the preparation work (pipeline, manifests, guide, reports, tests), not the pictures.

## What blocked the work
- Direct requests to `upload.wikimedia.org`, `commons.wikimedia.org`, `images.pexels.com` and `i.ibb.co` were refused by the environment's proxy (HTTP 403, "network settings don't allow this host"). I did not look for workarounds.
- The page-reading tool also could not open any Wikimedia Commons file or category page ("url_not_found"), although the search tool listed them. So **no new licence, creator or subject could be confirmed**, and nothing was downloaded, viewed or "verified".

## Numbers (never inflated; placeholders are not counted)
| Measure | Count |
|---|---:|
| Image records reviewed | 30 |
| Records whose source page was checked (Phase 6.1) | 18 |
| Records whose source page was not checked | 12 |
| Photographs downloaded and present | **0** |
| Photographs verified by looking at the picture | **0** |
| Hosted ImgBB URLs | 0 |
| Failed downloads | 30 (none could be attempted successfully) |
| Rejected images | 0 (nothing was seen) |
| Records needing review | 30 (all) |
| Species with an image record | 10 of 73 |
| New images added | 0 |

By country: Bangladesh 8, India 4, Nepal 4, South Africa 4, Brazil 3, Indonesia 3, Japan 2, Australia 2. By category: landscapes 11, wildlife 10, flowers 4, wonders 3, plants 1, fruits 1. All 30 are Pexels (Pexels License).

## Existing folder layout
Kept as it is: `public/images/countries/<country>/<category>/`, plus `shared/`, `species/`, `categories/`, `stories/`, `wonders/` (empty). It already matches the requested structure, so no folders were added or moved.

## Done
- **Audit and inventory** of the existing 30 records and the 73 species (`claude/phase-7-species-image-report.md`, `IMAGE_STATUS_SPECIES.csv`).
- **Download script** (`scripts/download-images.mjs`) already had retries, type and truncation checks. Added: `--country`, `--category`, `--dry-run`, only fetch records whose source page was checked (override `--include-unchecked`), duplicate-content warning, and `--force` keeps the old file as `.previous` instead of overwriting. Not tested against the real internet; tested against a local server.
- **ImgBB manual-upload kit**: `IMGBB_UPLOAD_MANIFEST.csv` (columns as requested, `imgbb_url` empty, 0 rows ready because no file exists), `IMGBB_UPLOAD_GUIDE.md` (order, mapping keys, steps), generator `npm run images:imgbb`.
- **Reports**: acquisition, licensing, verification (`claude/phase-8-image-*-report.md`), and `claude/phase-8-candidate-leads.md` (Commons titles to look at, clearly unverified, with a warning that one search result is a different species).
- `IMAGES.md`, README updated. No application code, design or data changed.

## Licensing issues
Pexels License only; not a Creative Commons licence. For the 12 not-checked records the licence is assumed from the host and not confirmed. No CC or public-domain image was added because Commons could not be read.

## Tests and checks
New `tests/e2e/phase8.spec.ts` (6 tests): upload manifest columns and ordering, no invented hosted URLs, "ready" only when a file exists, no stray image files without a record, guide honesty; and the download script in a sandbox against a local server: rejects an HTML page sent as an image, rejects HTTP 404 and tiny files, skips unchecked sources, respects `--country`, does not overwrite on a rerun, keeps `.previous` on `--force`, warns on duplicate content, `--dry-run` writes nothing. Results of the full suite, typecheck, lint, build and fresh-extraction run are in `claude/phase-8-test-results.txt`. Chromium only.

## Remaining missing images
63 of 73 species, all category cards without a species photo, all stories, most wonders: nothing with a real photograph on disk. Placeholders still display.

## Known limitations
No picture was seen by me at any point. The script has not run against a real host. Lead titles are unverified. The 12 not-checked Pexels licences are unconfirmed.

## What you can do (any one of these unblocks Phase 8 properly)
1. Run `npm run images:download -- --dry-run`, then `npm run images:download` on a machine with internet, look at every photo, upload by hand using the guide.
2. Allow `upload.wikimedia.org`, `commons.wikimedia.org` and `images.pexels.com` for this session's network, so I can retry the acquisition (a paid plan is needed to allow hosts) and I will research and verify licences from the Commons pages.
3. Send me photographs with their source and licence, and I will organise and register them.
