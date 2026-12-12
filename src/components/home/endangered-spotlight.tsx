import { SaveButton } from "@/components/collection/save-button";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Photo } from "@/components/shared/photo";
import { SectionHeading } from "@/components/shared/section-heading";
import { SourceLink } from "@/components/shared/source-link";
import { SpeciesCard } from "@/components/shared/species-card";
import { getAwaitingStatus, getCountryNames, getThreatened } from "@/lib/lookup";

export function EndangeredSpotlight() {
  return (
    <Section id="endangered" aria-labelledby="endangered-title">
      <SectionHeading id="endangered-title" title="Species under threat" description="A category is shown only where IUCN, or a museum reporting IUCN, was read. The source is named on each card." action={<Button asChild variant="outline"><Link href="/endangered">All endangered species</Link></Button>} />
      <ul className="grid gap-8 md:grid-cols-2">
        {getThreatened().map((s) => (
          <li key={s.id}>
            <SpeciesCard name={s.name} scientificName={s.scientificName} href={`/species/${s.id}`} status={s.status!.code} origin={getCountryNames(s.recordedIn)} image={{ alt: s.name }}
              action={<SaveButton itemKey={`species:${s.id}`} name={s.name} />}
              media={<Photo id={s.photoId} fallbackAlt={s.name} className="aspect-[4/3]" sizes="(min-width: 768px) 50vw, 100vw" />}>
              <p>{s.note}</p>
              <p className="text-sm text-muted-foreground">Category assessed or changed: {s.status!.assessed}</p>
              {s.referenceIds.map((id) => <SourceLink key={id} id={id} />)}
            </SpeciesCard>
          </li>
        ))}
      </ul>
      <h3 className="mt-14 text-subheading">Red List category not yet confirmed</h3>
      <p className="mt-2 max-w-2xl text-muted-foreground">These species are recorded here without an IUCN category until the Red List entry can be checked.</p>
      <ul className="mt-5 grid gap-x-10 border-t md:grid-cols-2">
        {getAwaitingStatus().map((s) => (
          <li key={s.id} data-awaiting className="relative border-b py-4 pr-14">
            <SaveButton itemKey={`species:${s.id}`} name={s.name} className="absolute top-4 right-0" />
            <p className="font-serif text-lg"><Link href={`/species/${s.id}`} className="underline underline-offset-4">{s.name}</Link>{s.scientificName && <i className="ml-2 text-muted-foreground">{s.scientificName}</i>}</p>
            <p className="text-sm font-semibold">{getCountryNames(s.recordedIn)}</p>
            <p className="mt-1 text-sm">{s.note}</p>
            {s.referenceIds.map((id) => <SourceLink key={id} id={id} className="mr-4 mt-1" />)}
          </li>
        ))}
      </ul>
    </Section>
  );
}
