"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { SearchX, X } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { applyState, facetLabels, getOptionLabel, getOptions, readState, writeState, type FacetId, type Filterable, type SortOrder } from "@/lib/filters";
import { search } from "@/lib/search";
import { SearchBox, type Suggestion } from "./search-box";

export interface ExplorerItem extends Filterable {
  node: React.ReactNode;
  suggestion?: Suggestion;
}

interface ExplorerProps {
  items: ExplorerItem[];
  facets: FacetId[];
  searchLabel: string;
  noun: [one: string, many: string];
}

type Props = ExplorerProps & { params: URLSearchParams };

function View({ items, facets, searchLabel, noun, params }: Props) {
  const pathname = usePathname();
  const state = readState(params, facets);

  // The field keeps its own value so typing never waits for the address bar. `written`
  // holds what this view has put there; any other new value (header search, a link,
  // the back button) came from elsewhere and replaces what is in the field.
  const [draft, setDraft] = useState(state.query);
  const [seen, setSeen] = useState(state.query);
  const [written, setWritten] = useState<string[]>([]);
  if (state.query !== seen) {
    setSeen(state.query);
    const echo = written.indexOf(state.query);
    if (echo === -1) setDraft(state.query);
    setWritten(echo === -1 ? [] : written.slice(echo + 1));
  }
  // The address holds the trimmed text, so remember it in that form.
  const remember = (query: string) => setWritten((list) => [...list, readState(new URLSearchParams(writeState({ ...state, query })), facets).query]);

  const view = { ...state, query: draft };
  const update = (next: Partial<typeof view>) => {
    const query = writeState({ ...view, ...next });
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  };
  const setQuery = (query: string) => {
    setDraft(query);
    remember(query);
    update({ query });
  };

  const results = applyState(items, view);
  const active = facets.filter((f) => view.selection[f]);
  const dirty = Boolean(draft || active.length || view.sort !== "default");
  const reset = () => {
    setDraft("");
    remember("");
    window.history.replaceState(null, "", pathname);
  };
  const select = (facet: FacetId, value: string) => {
    const selection = { ...view.selection, [facet]: value || undefined };
    // Category-only filters make no sense once the content type moves on.
    if (facet === "type" && value !== "categories") {
      delete selection.kind;
      delete selection.has;
    }
    update({ selection });
  };
  const suggest = (query: string) => search(items, query).flatMap((i) => i.suggestion ?? []).slice(0, 6);
  const shown = facets.filter((f) => !((f === "kind" || f === "has") && facets.includes("type") && view.selection.type !== "categories"));
  const countries = shown.includes("country") ? getOptions(items, "country", view) : [];
  const selects = shown.filter((f) => f !== "country").map((f) => [f, getOptions(items, f, view)] as const).filter(([, options]) => options.length > 0);
  const control = "h-11 w-full rounded-control border border-input bg-card px-3 text-base";

  return (
    <div className="space-y-6">
      <div role="search" aria-label={searchLabel} className="space-y-4 rounded-panel bg-secondary p-4 sm:p-5">
        <SearchBox label={searchLabel} value={draft} onChange={setQuery} getSuggestions={suggest} />
        {countries.length > 0 && (
          <fieldset>
            <legend className="mb-1.5 text-sm font-bold">Country</legend>
            <div role="group" aria-label="Filter by country" className="flex flex-wrap gap-2">
              {["", ...countries].map((value) => {
                const on = (view.selection.country ?? "") === value;
                return <Button key={value || "all"} size="sm" variant={on ? "sun" : "outline"} aria-pressed={on} onClick={() => select("country", value)}>{value ? getOptionLabel("country", value) : "All countries"}</Button>;
              })}
            </div>
          </fieldset>
        )}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {selects.map(([facet, options]) => (
            <label key={facet} className="block text-sm font-bold">
              {facetLabels[facet]}
              <select className={`${control} mt-1.5 font-normal`} value={view.selection[facet] ?? ""} onChange={(e) => select(facet, e.target.value)}>
                <option value="">Any</option>
                {options.map((value) => <option key={value} value={value}>{getOptionLabel(facet, value)}</option>)}
              </select>
            </label>
          ))}
          <label className="block text-sm font-bold">
            Sort
            <select className={`${control} mt-1.5 font-normal`} value={view.sort} onChange={(e) => update({ sort: e.target.value as SortOrder })}>
              <option value="default">{draft.trim() ? "Best match" : "Collection order"}</option>
              <option value="az">A to Z</option>
              <option value="za">Z to A</option>
            </select>
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <p role="status" className="mr-2 text-sm font-semibold">{results.length} {results.length === 1 ? noun[0] : noun[1]}</p>
        {active.map((facet) => {
          const text = `${facetLabels[facet]}: ${getOptionLabel(facet, view.selection[facet]!)}`;
          return (
            <Button key={facet} size="sm" variant="secondary" aria-label={`Remove filter ${text}`} onClick={() => select(facet, "")}>
              {text}<X aria-hidden />
            </Button>
          );
        })}
        {dirty && <Button size="sm" variant="link" onClick={reset}>Clear all</Button>}
      </div>

      <h2 className="sr-only">Results</h2>
      {results.length > 0
        ? <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{results.map((item) => <li key={item.key}>{item.node}</li>)}</ul>
        : <EmptyState icon={SearchX} title="Nothing matches" description="Try a shorter word, check the spelling, or remove a filter." action={<Button onClick={reset}>Clear all</Button>} />}
    </div>
  );
}

function WithParams(props: ExplorerProps) {
  const params = useSearchParams();
  return <View {...props} params={new URLSearchParams(params.toString())} />;
}

/** Search, filters and sorting over local items, kept in the address bar. */
export function Explorer(props: ExplorerProps) {
  // The fallback is what gets prerendered: the whole list, before the address is read.
  return <Suspense fallback={<View {...props} params={new URLSearchParams()} />}><WithParams {...props} /></Suspense>;
}
