import { SaveButton } from "@/components/collection/save-button";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";

const tabs = { leaf: "bg-leaf", sun: "bg-sun", coral: "bg-coral", blossom: "bg-blossom" } as const;

export function CategoryGrid() {
  return (
    <Section id="categories" tone="cream" aria-labelledby="categories-title">
      <SectionHeading id="categories-title" title="Explore by category" description="What this collection holds so far. Empty categories are waiting for sources, not for filler." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((c) => (
          <li key={c.id} className={cn("flex flex-col gap-2 rounded-panel p-5 text-on-accent", tabs[c.color])}>
            <div className="flex items-start justify-between gap-2">
              <h3 className="min-w-0 text-subheading break-words"><Link href={`/categories/${c.id}`} className="underline underline-offset-4">{c.name}</Link></h3>
              <SaveButton itemKey={`category:${c.id}`} name={c.name} />
            </div>
            <p className="text-sm">{c.description}</p>
            {c.entries.length > 8 ? (
              <p className="mt-auto pt-2 text-sm font-bold"><Link href={`/categories/${c.id}`} className="underline underline-offset-4">Browse all {c.entries.length} entries</Link></p>
            ) : c.entries.length ? (
              <details className="mt-auto pt-2">
                <summary className="cursor-pointer text-sm font-bold">Show {c.entries.length} {c.entries.length === 1 ? "entry" : "entries"}</summary>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">{c.entries.map((e) => <li key={e.key}><Link href={e.href} className="underline underline-offset-2">{e.label}</Link></li>)}</ul>
              </details>
            ) : <p className="mt-auto pt-2 text-sm font-bold">No verified entries yet</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
