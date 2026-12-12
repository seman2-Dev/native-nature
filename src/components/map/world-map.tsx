"use client";

import Link from "next/link";
import { useState } from "react";
import { Flag } from "@/components/shared/flag";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface MapCountry {
  id: string;
  name: string;
  d: string;
  highlights: string[];
}

/** The button list is the keyboard and no-map way in. The shapes are a pointer shortcut. */
export function WorldMap({ width, height, others, countries }: { width: number; height: number; others: string; countries: MapCountry[] }) {
  const [selectedId, setSelectedId] = useState("bangladesh");
  const selected = countries.find((c) => c.id === selectedId) ?? countries[0]!;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="min-w-0 space-y-4">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full rounded-plate bg-map-water" role="group" aria-label="World map with the eight listed countries highlighted">
          <path d={others} className="fill-map-land stroke-map-border" strokeWidth={0.5} />
          {countries.map((c) => (
            <path key={c.id} d={c.d} data-country={c.id} role="button" tabIndex={0} aria-label={`${c.name}${c.id === selectedId ? " (selected)" : ""}`} aria-pressed={c.id === selectedId}
              onClick={() => setSelectedId(c.id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSelectedId(c.id); } }}
              strokeWidth={c.id === selectedId ? 2 : 0.6}
              className={cn("cursor-pointer stroke-map-border outline-none focus-visible:stroke-ring focus-visible:[stroke-width:2.5]", c.id === selectedId ? "fill-map-selected" : "fill-map-available hover:opacity-75")}>
              <title>{c.name}</title>
            </path>
          ))}
        </svg>
        <ul className="flex flex-wrap gap-2" aria-label="Choose a country">
          {countries.map((c) => (
            <li key={c.id}>
              <Button size="sm" variant={c.id === selectedId ? "sun" : "outline"} aria-pressed={c.id === selectedId} onClick={() => setSelectedId(c.id)}>{c.name}</Button>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">Boundaries: Natural Earth via world-atlas, simplified. They do not imply any position on disputed territory.</p>
      </div>
      <div className="self-start rounded-panel border bg-card p-5 text-card-foreground" aria-live="polite">
        <div className="flex items-center gap-3"><Flag countryId={selected.id} /><h3 className="text-subheading">{selected.name}</h3></div>
        {selected.highlights.length ? (
          <ul className="mt-3 list-disc space-y-1 pl-4">{selected.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        ) : <p className="mt-3">No verified species yet.</p>}
        <div className="mt-5 flex flex-wrap gap-2">
          <Button asChild><Link href={`/countries/${selected.id}`}>Open country page</Link></Button>
          <Button asChild variant="outline"><Link href={`/#country-${selected.id}`}>See symbols and sources</Link></Button>
        </div>
      </div>
    </div>
  );
}
