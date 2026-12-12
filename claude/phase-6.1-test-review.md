# NativeNature Phase 6.1: review of the four modified tests

There is no Git repository, so "the Git diff" is a diff of `tests/e2e` against the Phase 5 ZIP. Only `detail.spec.ts` and `discovery.spec.ts` differ, and exactly four tests were changed in Phase 6. In each, Phase 6 replaced a fixed number with a count read from the `categories` dataset it was testing.

| # | Test | Original purpose | Why Phase 6 changed it | Weaker? |
|---|---|---|---|---|
| 1 | detail: "categories without verified content say so" | Medicinal plants and Rare plants were empty in Phase 5; the page had to say "No verified entries yet" | Phase 6 filled both categories, so the old assertion failed. The test was rewritten to loop over every category and expect the message only when `entries.length` is 0 | **Yes.** No category is empty now, so the empty state was never exercised, and the expectation came from the data under test |
| 2 | detail: "category country filter narrows and restores the list" | Wildlife filtered by Indonesia gave exactly 1 entry ("1 entry"), then restored | Indonesia wildlife grew from 1 to 7 | **Yes.** The expected count was computed from the dataset, so a wrong or missing record would still pass |
| 3 | discovery: "category type and available content filters appear for categories only" | The "No entries yet" filter returned the 2 empty categories | No category is empty now, so the test chose "wonders" and read the count from the dataset | **Yes.** The empty-category filter was no longer covered, and the count was data-derived |
| 4 | discovery: "category pages filter by country and keep it in the address" | `/categories/wildlife?country=indonesia` showed 1 card | Same growth as test 2 | **Yes.** Same reason |

The changes were legitimate (the content grew), but the replacement checks were weaker than the originals. I should have reported that at the time.

## What was restored

- **Test 1** is now "categories list exactly the verified entries they should, and none says it is empty". It checks, with hand-written lists, that Medicinal plants shows Amloki, Arjun, Hijal and Neem; Rare plants shows Wollemi pine; Endangered species shows African penguin and Komodo dragon; Fruits shows Amloki and Jackfruit. It also checks that the other eight categories show no empty message and have articles.
- **Test 2** now expects 46 wildlife entries, then exactly seven for Indonesia, with the seven names written out (Komodo dragon, Timor deer, Crab-eating macaque, Rinca rat, Dugong, Sumatran orangutan, Sumatran tiger), the status "7 entries", and 46 again after clearing.
- **Test 3** expects 2 categories (Natural ecosystems, Natural wonders) for "Natural wonders" and asserts the "No entries yet" option is absent while every category has entries.
- **Test 4** expects 7 cards with the same seven names.

## Empty states, tested with controlled mocks (`tests/e2e/phase6-1.spec.ts`)

The empty category case cannot occur in the real data, so it is tested with mock items passed to the real filter functions: the "No entries yet" filter returns exactly the mock empty categories; the option list includes it only when such items exist; a country filter with no match returns an empty list and clearing restores it; sorting A to Z and Z to A is stable. In the browser, `/categories/fruits?country=japan` shows "Nothing matches" and "Clear all" restores two entries. The mock items live only in the test file.

The "No verified entries yet" component was extracted to `src/components/categories/category-empty.tsx` (no change in output). Rendering it alone in Node was not possible with the test runner (it cannot resolve `next/link`), so the page-level empty category state is covered only through the filter mocks above. That is a gap I am reporting rather than hiding.

## New explicit data invariants

Which records are native (12) and endemic (6), that amloki and white water lily are not native after the source check, and the totals of 73 species and 33 Bangladesh records.

## Phase 5 tests

The other 186 Phase 5 tests and all 146 Phase 6 tests are unchanged. No test was deleted, skipped or loosened in Phase 6.1.

## Phase 7 addendum (7 December 2026)

No test was deleted, skipped or loosened. Three existing tests were changed, all for the same legitimate reason or a data change, and each is explained here:

1. `phase6-1.spec.ts`, native list: keora and white-water-lily were added to the explicit native list (14 records now). Evidence: Kew POWO lists Bangladesh in both native ranges (retrieved 2026-12-07). Amloki is still not native.
2. `phase6-1.spec.ts`, map route test: it now clicks Nepal inside the list named "Choose a country". Map shapes became keyboard buttons in Phase 7, so the name "Nepal" matches two buttons. The assertion afterwards is unchanged.
3. `home.spec.ts`, "map selection works from the list and the shapes": the Australia click is scoped to the same list for the same reason. Both assertions after it are unchanged, and the shape click is still tested.
