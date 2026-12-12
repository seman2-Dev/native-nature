import { SaveButton } from "@/components/collection/save-button";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Photo } from "@/components/shared/photo";
import { SourceLink } from "@/components/shared/source-link";
import { wonders } from "@/data/wonders";
import { getCountryNames } from "@/lib/lookup";
import { cn } from "@/lib/utils";

export function WondersSection() {
  return (
    <Section id="wonders" tone="deep" aria-labelledby="wonders-title">
      <SectionHeading id="wonders-title" title="Natural wonders" description="Three habitats to start with. Each country page lists its others." />
      <ul className="grid gap-8 lg:grid-cols-2">
        {wonders.filter((w) => w.featured).map((w, i) => (
          <li key={w.id} className={cn(i === 0 && "lg:row-span-2")}>
            <Photo id={w.photoId} fallbackAlt={w.name} className="aspect-[16/9]" sizes="(min-width: 1024px) 50vw, 100vw" />
            <h3 className={cn("mt-4", i === 0 ? "text-heading" : "text-subheading")}>{w.name}</h3>
            <p className="text-sm font-bold text-sun">{getCountryNames([w.countryId])}</p>
            <p className="mt-2 max-w-xl">{w.text}</p>
            <SourceLink id={w.referenceId} className="mt-2" />
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <SaveButton itemKey={`wonder:${w.id}`} name={w.name} />
              <Link href={`/countries/${w.countryId}#wonder-${w.id}`} className="text-sm font-bold underline underline-offset-4">More about {w.name}</Link>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
