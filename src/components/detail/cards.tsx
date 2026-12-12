import Link from "next/link";
import { SaveButton } from "@/components/collection/save-button";
import { Photo } from "@/components/shared/photo";
import { SpeciesCard } from "@/components/shared/species-card";
import { getCountryNames } from "@/lib/lookup";
import type { Species, Story } from "@/types/content";

export function SpeciesLinkCard({ species: s }: { species: Species }) {
  return (
    <SpeciesCard name={s.name} scientificName={s.scientificName} href={`/species/${s.id}`} status={s.status?.code} origin={getCountryNames(s.recordedIn)} image={{ alt: s.name }}
      action={<SaveButton itemKey={`species:${s.id}`} name={s.name} />}
      media={<Photo id={s.photoId} fallbackAlt={s.name} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />}>
      <p className="text-sm">{s.note}</p>
    </SpeciesCard>
  );
}

export function SpeciesGrid({ species }: { species: Species[] }) {
  return <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{species.map((s) => <li key={s.id}><SpeciesLinkCard species={s} /></li>)}</ul>;
}

export function StoryLinks({ stories }: { stories: Story[] }) {
  return (
    <ul className="divide-y border-y">
      {stories.map((s) => (
        <li key={s.id} className="flex items-center justify-between gap-4 py-4">
          <div>
            <h3 className="text-subheading"><Link href={`/stories/${s.id}`} className="underline-offset-4 hover:underline">{s.title}</Link></h3>
            <p className="text-muted-foreground">{s.excerpt}</p>
          </div>
          <SaveButton itemKey={`story:${s.id}`} name={s.title} />
        </li>
      ))}
    </ul>
  );
}
