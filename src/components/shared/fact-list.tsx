import * as React from "react";
import { DemoFlag } from "./demo-flag";

/** Scientific information panel. Rows without a value are left out. */
export function FactList({ title, facts, demo }: { title: string; demo?: boolean; facts: { term: string; value?: React.ReactNode }[] }) {
  return (
    <div className="rounded-plate border bg-card p-2.5">
      <div className="border border-input/60 p-4">
        {demo && <DemoFlag className="mb-3" />}
        <h3 className="text-subheading">{title}</h3>
        <dl className="mt-3 divide-y">
          {facts.filter((f) => f.value).map((f) => (
            <div key={f.term} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 py-2.5 text-sm">
              <dt className="text-muted-foreground">{f.term}</dt>
              <dd className="break-words">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
