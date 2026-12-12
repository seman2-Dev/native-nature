import { SourceLink } from "@/components/shared/source-link";
import { cn } from "@/lib/utils";
import type { Cited } from "@/types/content";

/** A titled part of a detail page. */
export function Block({ id, title, className, children }: { id: string; title: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-24 border-t pt-8", className)}>
      <h2 id={`${id}-title`} className="mb-5 text-heading">{title}</h2>
      {children}
    </section>
  );
}

export function CitedText({ items }: { items: Cited[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.text}>
          <p className="max-w-2xl">{item.text}</p>
          <SourceLink id={item.referenceId} className="mt-1" />
        </li>
      ))}
    </ul>
  );
}

export function References({ ids }: { ids: string[] }) {
  return (
    <Block id="references" title="Sources and references">
      <ul className="space-y-2">{[...new Set(ids)].map((id) => <li key={id}><SourceLink id={id} /></li>)}</ul>
    </Block>
  );
}
