import * as React from "react";

/** Layout for search and filter controls on listing pages. Used by the design-system preview; live filtering is in discovery/explorer. */
export function FilterBar({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="search" aria-label={label} className="grid items-end gap-4 rounded-panel bg-secondary p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]">
      {children}
    </div>
  );
}
