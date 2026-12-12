# NativeNature Phase 7.1 test review: the intermittent category test

## Original failure

`detail.spec.ts:79`, run 1 of the investigation (trace kept):

```
Error: wildlife
expect(received).toBeGreaterThan(expected)
Expected: > 0   Received: 0
  95 |     expect(await page.locator("main article").count(), id).toBeGreaterThan(0);
```

The trace shows `goto /categories/wildlife` finishing (load event) at 342303 ms, a retrying `expect` passing at 342366 ms, and `queryCount("main article")` returning 0 at 342394 ms. The error-context page snapshot, taken afterwards, shows all 46 wildlife entries on the page. So the list appeared after the load event.

## Root cause: a genuine application defect (category 1), exposed by a non-retrying test read

The four dynamic routes (`/categories/[slug]`, `/countries/[slug]`, `/species/[slug]`, `/stories/[slug]`) each had a `loading.tsx` (a skeleton, "Loading page"). With a `loading.tsx`, Next wraps the page in a Suspense boundary and, even for statically generated pages, sends the real content inside `<div hidden id="S:0">` after the skeleton. An inline script (`$RC`) then swaps it in. Evidence:

1. The server HTML of `/categories/wildlife` (Phase 7 build) contains `Loading page`, a `<template id="B:0">`, and a `<div hidden id="S:0">` holding the header and all 46 `<article>` elements.
2. A probe that logged `main article` count at the `load` event, over 30 loads with a 4x CPU slowdown (Chrome DevTools throttling), found **count 0 at load in 5 of 30 loads (first probe) and 24 of 30 (second)**, becoming 46 shortly after. Rate depends on load, which is why the failure was intermittent and appeared mostly in long full runs.
3. After removing the four `loading.tsx` files: the HTML has no `Loading page`, no hidden `S:` segment, and the same probe found **0 of 30** loads with any change after the load event.

Why it matters beyond the test: the content stays hidden until a script runs, so without JavaScript a visitor sees only a skeleton, and with JavaScript the real page is revealed after the skeleton. These routes are fully static (`generateStaticParams`, `dynamicParams = false`), so the skeleton gave no benefit.

Not causes (checked): shared browser state (each test has a fresh context), LocalStorage leakage, dataset mutation (the server is read-only static content), sort order (explicit, sorted comparison), parallel workers (the 40x stress with 2 workers passed), CPU load alone (the stress passed; load only widens the window).

A first attempt to also replace `useSearchParams` in the Explorer was made and **dropped**: the probe results that seemed to implicate it were taken against a stale server process still holding the old build. With a clean restart the original Explorer showed no change after load, so that code was left as it was.

## Fix

- Deleted `src/app/{categories/[categorySlug],countries/[countrySlug],species/[speciesSlug],stories/[storySlug]}/loading.tsx` and the now unused `src/components/detail/loading.tsx`.
- No change to the original test, its explicit expected lists or its assertions.

## Why it is reliable

The content is now in the first HTML document, so there is nothing to wait for. New tests (`phase7.spec.ts`, "detail content is in the first document...") check the raw HTML of four routes for no skeleton and no hidden streamed segment, and load a category six times at 4x CPU slowdown asserting the list is present at the load event. **All five new tests fail on the unfixed Phase 7 build and pass on the fixed one** (run against both).

## Assertions preserved

Every assertion of the original test is unchanged, including `toEqual` against explicit name lists and the `> 0` counts. No `waitForTimeout`, no retries, no worker restriction, no skipped test.

## Other test changes in this phase

Added: three tests of the site-address resolver (explicit expected values), five tests above. Nothing deleted or loosened.

## Remaining limitations

- Other tests still read some values with non-retrying calls after `goto`; with the fix the document is complete at load, but hydration (event handlers) may still finish later. Tests that click do so through retrying locators.
- Chromium only; no other browser or real device.
