import Link from "next/link";
import { Photo } from "@/components/shared/photo";
import { StatusBadge } from "@/components/shared/status-badge";
import type { CatalogItem } from "@/lib/catalog";
import { getCountryNames } from "@/lib/lookup";

/** One catalog item of any type. Used by search results and the saved collection. */
export function ContentCard({ item, action }: { item: CatalogItem; action: React.ReactNode }) {
  return (
    <article data-key={item.key} className="relative flex h-full flex-col gap-3 rounded-plate border bg-card p-3 hover:shadow-lift">
      <Photo id={item.photoId} fallbackAlt={item.title} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
      <div className="flex grow flex-col gap-2">
        <p className="text-sm font-bold text-emerald">{item.label}</p>
        <h3 className="text-subheading"><Link href={item.href} className="after:absolute after:inset-0 underline-offset-4 hover:underline">{item.title}</Link></h3>
        {item.scientificName && <p className="font-serif text-muted-foreground italic">{item.scientificName}</p>}
        <p className="line-clamp-3 text-sm">{item.summary}</p>
        {item.type !== "country" && item.facets.country?.length && item.type !== "category" ? <p className="text-sm text-muted-foreground">{getCountryNames(item.facets.country)}</p> : null}
        {item.status && <StatusBadge status={item.status} />}
        <div className="relative z-10 mt-auto flex justify-end pt-1">{action}</div>
      </div>
    </article>
  );
}
