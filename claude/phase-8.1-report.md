# NativeNature Phase 8.1 report

Date: 11 December 2026. **Outcome: the acquisition was NOT performed.** The Phase 8.1 brief asks for the work to run on your Ubuntu machine. This session runs in a cloud container, is not linked to your computer, and its network still refuses every image host (retested at the start: `commons.wikimedia.org`, `upload.wikimedia.org`, `images.pexels.com` all HTTP 403 from the session proxy). I did not work around that and I did not fabricate downloads or "visual verification".

## Counts (unchanged from Phase 8, nothing was added)
Image records 30 (Pexels). Sources successfully accessed: none. Sources unavailable: Wikimedia Commons, Pexels, ImgBB (all blocked here). Photographs downloaded 0. Photographs visually verified 0. Needs review 30. Rejected 0. Failed downloads 30 (no attempt could succeed). Country counts: Bangladesh 8, India 4, Nepal 4, South Africa 4, Brazil 3, Indonesia 3, Japan 2, Australia 2. Category counts: landscapes 11, wildlife 10, flowers 4, wonders 3, plants 1, fruits 1. Remaining placeholders: 63 of 73 species, plus every category, story and most wonder slots. Licensing issues: as in Phase 8 (Pexels License only; 12 records' licences unconfirmed).

## Review of the Phase 8 implementation
Reviewed `download-images.mjs`, the manifests and reports. Its validation (type, size, truncation, HTML rejection), overwrite protection (`.previous`), duplicate warning and filters are covered by sandbox tests against a local server. Not yet exercised against a real host. One thing to know: `--force` keeps a `.previous` copy, which you may delete after checking; the script never deletes it.

## What was added so that your local run is quick and safe
- `scripts/commons-lookup.mjs` (`npm run images:commons`): reads licence, creator, size, categories for Commons files from the official MediaWiki API with a descriptive User-Agent. Report only; flags non-CC0/PD/CC BY/CC BY-SA licences (including NC and ND); never approves or writes to the manifest.
- `scripts/image-gallery.mjs` (`npm run images:gallery`): generates `IMAGE_REVIEW_GALLERY.html` with each photo (if its file exists), expected subject, source, licence and unchecked review boxes. With 0 files it shows "no local file" for all 30 records; it claims nothing.
- `PHASE_8.1_LOCAL_RUNBOOK.md`: exact zsh commands for Ubuntu with Node 24 and npm, no `sudo`.
- 3 new tests (`tests/e2e/phase8-1.spec.ts`) using a local mock API: licence flags, HTML stripping, no auto-approval, gallery honesty.

## Tests
See `claude/phase-8.1-test-results.txt` (fresh extraction: install, typecheck, lint, build, audit, full Playwright run). Chromium only; the cloud machine uses Node 22 and npm 10, not your Node 24 and npm 12, so **Node 24 / npm 12 compatibility was not tested**.

## Known limitations
No photograph was acquired or seen. The two new scripts were tested only against mock data, not the live Commons API. Candidate leads remain unverified.

## What is needed from you
Run the runbook locally (or start Claude Code in the project folder on your machine, where it can reach Commons and view the pictures), then send back the ZIP or the results for a final integration pass.
