import * as React from "react";
import { cn } from "@/lib/utils";

/** Responsive card grid: one column on phones, up to four on large screens. */
export function CardGrid({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul className={cn("grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", className)} {...props} />;
}

/** Reading column plus side panel, used by species, country and story pages. */
export function SplitLayout({ aside, children }: { aside: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
      <div className="min-w-0">{children}</div>
      <aside className="lg:sticky lg:top-24 lg:self-start">{aside}</aside>
    </div>
  );
}
