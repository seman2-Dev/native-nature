# NativeNature Phase 7.1 audit (9 to 10 December 2026)

## Baseline

| Item | Value |
|---|---|
| Working copy vs delivered `native-nature-phase-7.zip` | Identical (`diff -r`, excluding node_modules, .next, test-results, tsbuildinfo). ZIP SHA-256 `91d758164c17d70323414924ec7c9d0ec90e25ccc41c455e6131f63d2c4b3331` |
| Node.js / npm | v22.23.5 / 10.9.9 |
| Playwright / browser | 1.63.0 / Chromium 158.0.8127.88 (Chromium only) |
| Environment | Ubuntu 24.04.5, Linux 6.18 cloud VM, 2 CPUs, 8 GB RAM, Intel Xeon 2.3 GHz |
| Tests discovered | 371 in 7 files (Phase 7) |
| Config | `fullyParallel: true`, default workers, production server (`next start`) on port 3100, no retries |

## The failing test

`tests/e2e/detail.spec.ts:79` "categories list exactly the verified entries they should, and none says it is empty". It opens 12 category pages. After each `page.goto` (waits for the `load` event) it checks, with non-retrying reads, that no "No verified entries yet" text exists and that `main article` titles or counts match explicit expectations.

## Initial results of this phase (unmodified Phase 7 ZIP, fresh extraction, traces on)

| Run | Result |
|---|---|
| Investigation run 1 | 370 passed, 1 failed (this test), 9.0 min |
| Investigation run 2 | 370 passed, 1 failed (this test), 9.2 min |
| Stress repeat (40x, 2 workers, three CPU-hog processes) | 40 passed. The failure was **not** reproduced by CPU load alone |

(Together with the two failures reported in Phase 7, the test failed in 4 full runs of the unmodified code, in a fresh extraction each time.)

Details of the cause are in `claude/phase-7.1-test-review.md`. No test was modified before the cause was understood.
