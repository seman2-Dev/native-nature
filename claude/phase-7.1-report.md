# NativeNature Phase 7.1 report: test stability, regression audit and release verification

Date: 10 December 2026. Status: **the release-blocking test issue is fixed and verified; the project is NOT declared production-ready** (see sections 13 to 15).

## 1. Initial baseline
Working copy identical to `native-nature-phase-7.zip` (SHA-256 `91d75816...b3331`). Node 22.23.5, npm 10.9.9, Playwright 1.63.0, Chromium 158.0.8127.88, Ubuntu 24.04, 2 CPUs. 371 tests discovered. Two further full runs of the unmodified ZIP each failed once (370 passed, 1 failed). Details in `claude/phase-7.1-audit.md`.

## 2. Exact intermittent failure
`detail.spec.ts` "categories list exactly the verified entries...": `main article` count was 0 for `/categories/wildlife` right after `page.goto` (trace kept). Four failures in four full runs of the unmodified code in a fresh extraction; never in the working copy's full runs; never alone, never in 40 stress repeats.

## 3. Root cause
A genuine application defect, not a test-isolation problem. The four dynamic routes had `loading.tsx` skeletons. Next therefore sent the real page content inside a hidden element and revealed it with an inline script, which could run after the browser's `load` event. Measured: list absent at load in 5 of 30 and 24 of 30 loads at 4x CPU slowdown; present in 30 of 30 after the fix. Without JavaScript the content would never be revealed. Evidence and ruled-out causes: `claude/phase-7.1-test-review.md`.

## 4. Fix implemented
Removed the four `loading.tsx` files and the unused `src/components/detail/loading.tsx`. No test assertion was changed.

## 5. Test review summary
The original test is untouched. Eight tests were added: five check that detail HTML has no skeleton or hidden streamed segment and that a category list is in the DOM at `load` under 4x CPU slowdown (**all five fail on the Phase 7 build and pass on the fixed one**), and three check the site-address resolver with explicit values.

## 6. Five-run stability (fresh extraction, `npm ci`, own build, no reused artifacts)
| Run | Passed | Failed | Skipped | Duration |
|---|---:|---:|---:|---:|
| 1 | 379 | 0 | 0 | 7.4 min |
| 2 | 379 | 0 | 0 | 7.3 min |
| 3 | 379 | 0 | 0 | 7.5 min |
| 4 | 379 | 0 | 0 | 7.2 min |
| 5 | 379 | 0 | 0 | 7.3 min |

These were run on `native-nature-phase-7.1-A.zip`. The final ZIP differs only by added documentation (report, results file, README note); see section 15 for the code-identity check. Five runs on one machine show no failure; they cannot prove the absence of every possible flake.

## 7. TypeScript
Pass (`npm run typecheck`, strict).

## 8. ESLint
Pass, 0 warnings.

## 9. Production build
Pass. With `NEXT_PUBLIC_SITE_URL` unset the build prints a warning.

## 10. npm audit
0 vulnerabilities (full `npm audit` in the fresh extraction).

## 11. Functional regression results
The full suite (379 tests) covers homepage, listing and detail pages for countries, species, categories, endangered species, stories and wonders, the map (including keyboard use), global search and suggestions, filters, sorting, URL state, My Nature Collection and LocalStorage persistence, light and dark themes, responsive navigation and widths 320 to 1920 px, image fallbacks, metadata, internal links, accessibility (axe) and console cleanliness. All passed in all five runs. Chromium only.

## 12. Production configuration
`NEXT_PUBLIC_SITE_URL` (an origin, set before the build; placeholder `https://www.example.com` in `.env.example`; no domain is chosen for you). It is normalised (path and slash stripped, scheme added, non-http values rejected). `VERCEL_PROJECT_PRODUCTION_URL` is the fallback on Vercel. A verification build with the placeholder showed: sitemap 111 URLs all on the configured origin, `Sitemap:` line in robots.txt, canonical and `og:url` and `og:image` on the origin, and no "localhost" in the checked pages. Unset, URLs point at localhost and the build warns: do not deploy that build.

## 13. Known limitations
No real photographs (63 of 73 species show placeholders); taxonomic and conservation review incomplete (see `claude/phase-7-data-review.md`); only Chromium tested; no screen reader, real-device, Safari, Firefox or performance measurement; the production-URL check used a placeholder domain, not your site.

## 14. Remaining user actions
1. Set `NEXT_PUBLIC_SITE_URL` to your real address before deploying.
2. Supply photographs and licence details through the manual ImgBB workflow (`IMAGES.md`, `IMAGE_MANIFEST.csv`).
3. Resolve the "needs manual review" items in the Phase 7 data review.
4. Review the site yourself in real browsers and on a phone.
5. Provide the repository URL when you want Git set up (nothing initialised).

## 15. Final release recommendation
The test-stability blocker is resolved with a documented root cause, a fix and regression tests. Technically the code is stable on this evidence. I do not recommend publishing it as a finished product yet, because the remaining items in sections 13 and 14 (photographs, data review, manual browser review, real domain) are still open. Code identity between the tested ZIP-A and the final ZIP is checked by `diff -r` excluding the three documentation files, result recorded in the delivery message.
