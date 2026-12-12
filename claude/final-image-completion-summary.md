# NativeNature: image completion summary (12 December 2026)

**Status: the image work is NOT complete, and no country is complete.** This session runs in a cloud container whose network settings refuse every image and biodiversity host. Retested this turn: Wikimedia Commons, GBIF and iNaturalist returned HTTP 403 from the session proxy, and the page-reading tool would not open any address that no search had surfaced. Earlier phases showed Pexels and ImgBB refused too. I did not bypass this and did not look for other routes.

## What exists
- 30 image records (Pexels), 18 with a checked source page, 0 files on disk, 0 visually verified, 0 hosted ImgBB URLs.
- 13 country-species links (10 distinct species) show a record; the rest of the 73 species show labelled placeholders.
- Tools, all tested against local mock servers: download script (checked records only, type/size/HTML/duplicate checks, no silent overwrite), Commons lookup (report only, flags NC/ND), review gallery, ImgBB upload manifest and guide, per-country reports (`claude/image-reports/`, regenerate with `npm run images:reports`).

## What is missing (cannot be done from this session)
Acquiring any photograph, opening any Commons file page, looking at any picture, and therefore approving any image. Nothing in the manifests was upgraded.

## What you do next
Run the workflow on a machine with internet and a screen: `PHASE_8.1_LOCAL_RUNBOOK.md` (Claude Code started in the project folder on your computer can reach Commons and view each photo). Bring back the ZIP or the reports for review.

## Other project caveats (unchanged)
Taxonomic review covers 11 of 73 species; two names unresolved; only two IUCN categories recorded; Chromium-only testing; set `NEXT_PUBLIC_SITE_URL` before deploying. Not production-ready.
