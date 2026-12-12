import { SaveButton } from "@/components/collection/save-button";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Photo } from "@/components/shared/photo";
import { SectionHeading } from "@/components/shared/section-heading";
import { Flag } from "@/components/shared/flag";
import { SourceLink } from "@/components/shared/source-link";
import { Section } from "@/components/layout/section";
import { CardGrid } from "@/components/layout/layouts";
import { countries } from "@/data/countries";
import { countEntries, getSpeciesByCountry, summarise } from "@/lib/lookup";

const basisLabel = { official: "official", reference: "reference work", unverified: "unverified" } as const;

export function FeaturedCountries() {
  return (
    <Section id="countries" aria-labelledby="countries-title">
      <SectionHeading id="countries-title" title="Eight countries" description="National symbols are listed apart from species, and “native” appears only where a source says so. Open a country to see more." action={<Button asChild variant="outline"><Link href="/countries">View all countries</Link></Button>} />
      <CardGrid>
        {countries.map((c) => {
          const recorded = getSpeciesByCountry(c.id);
          const sources = [...new Set([...c.symbols.map((s) => s.referenceId), ...recorded.flatMap((n) => n.referenceIds)])];
          return (
            <li key={c.id} id={`country-${c.id}`} className="scroll-mt-24">
              <article className="flex h-full flex-col gap-4 overflow-hidden rounded-panel border bg-card p-5">
                <div className="-mx-5 -mt-5 flex items-center gap-3 bg-deep px-5 py-4 text-deep-foreground"><Flag countryId={c.id} className="w-11 shrink-0" /><h3 className="min-w-0 text-subheading break-words"><Link href={`/countries/${c.id}`} className="underline-offset-4 hover:underline">{c.name}</Link></h3><SaveButton itemKey={`country:${c.id}`} name={c.name} className="ml-auto" /></div>
                <Photo id={c.heroPhotoId} fallbackAlt={`Landscape of ${c.name}`} className="aspect-[16/10]" sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" />
                <p className="text-sm text-muted-foreground">{countEntries(c)} {countEntries(c) === 1 ? "entry" : "entries"} in this collection</p>
                <div>
                  <h4 className="font-sans text-sm font-bold">National symbols</h4>
                  {c.symbols.length === 0 ? <p className="mt-1 text-sm">None listed yet.</p> : (
                    <ul className="mt-1 space-y-1.5 text-sm">
                      {c.symbols.map((s) => (
                        <li key={`${s.kind}-${s.name}`}>
                          {s.kind[0]!.toUpperCase() + s.kind.slice(1)}: {s.name} <span className="text-muted-foreground">({basisLabel[s.basis]})</span>
                          {s.scientificName && <span className="block font-serif text-muted-foreground italic">{s.scientificName}</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                  {c.symbolNote && <p className="mt-2 text-xs text-muted-foreground">{c.symbolNote}</p>}
                </div>
                <div>
                  <h4 className="font-sans text-sm font-bold">Species recorded here</h4>
                  <p className="mt-1 text-sm">{recorded.length ? summarise(recorded.map((s) => (s.native ? `${s.name} (native)` : s.name))).join(", ") : "None verified yet."}</p>
                </div>
                <p className="mt-auto"><Link href={`/countries/${c.id}`} className="font-bold underline underline-offset-4">Explore {c.name}</Link></p>
                <details className=" border-t pt-3">
                  <summary className="cursor-pointer text-sm font-semibold">Sources ({sources.length})</summary>
                  <ul className="mt-2 space-y-1">{sources.map((id) => <li key={id}><SourceLink id={id} /></li>)}</ul>
                </details>
              </article>
            </li>
          );
        })}
      </CardGrid>
    </Section>
  );
}
