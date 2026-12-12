import { SaveButton } from "@/components/collection/save-button";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Block, CitedText, References } from "@/components/detail/block";
import { SpeciesGrid, StoryLinks } from "@/components/detail/cards";
import { Container } from "@/components/layout/container";
import { SplitLayout } from "@/components/layout/layouts";
import { FactList } from "@/components/shared/fact-list";
import { Photo } from "@/components/shared/photo";
import { SourceLink } from "@/components/shared/source-link";
import { StatusBadge } from "@/components/shared/status-badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { species } from "@/data/species";
import { speciesProfiles } from "@/data/species-profiles";
import { stories } from "@/data/stories";
import { getTaxonomyCheck, type TaxonomyCheck } from "@/data/taxonomy";
import { getCountry, getRelatedSpecies, getSpecies, getSymbolRoles } from "@/lib/lookup";
import { pageMetadata } from "@/lib/seo";
import type { SpeciesGroup, SpeciesProfile } from "@/types/content";

type Props = { params: Promise<{ speciesSlug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => species.map((s) => ({ speciesSlug: s.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSpecies((await params).speciesSlug);
  if (!s) return {};
  const names = s.scientificName ? `${s.name} (${s.scientificName})` : s.name;
  return pageMetadata(s.name, `${names}. ${s.note}`, `/species/${s.id}`, s.photoId);
}

const checkLabel = { accepted: "Name accepted", synonym: "Other name preferred", unresolved: "Not resolved" } as const;

/** What the taxonomic databases say about the name above, or an honest "not checked". */
function nameCheck(check?: TaxonomyCheck) {
  if (!check) return "Not cross-checked against a taxonomic database yet.";
  return (
    <span className="block space-y-1">
      <b>{checkLabel[check.status]}</b>{check.acceptedName && <>: <i>{check.acceptedName}</i></>}
      <span className="block text-xs">{check.note} Checked {check.checkedOn}.</span>
      {check.referenceId && <SourceLink id={check.referenceId} />}
    </span>
  );
}

const categoryOf: Record<SpeciesGroup, { id: string; label: string }> = {
  flower: { id: "flowers", label: "Flowers" }, tree: { id: "trees", label: "Trees" }, fruit: { id: "fruits", label: "Fruits" },
  bird: { id: "birds", label: "Birds" }, wildlife: { id: "wildlife", label: "Wildlife" },
  plant: { id: "plants", label: "Plants" }, reptile: { id: "wildlife", label: "Wildlife" }, amphibian: { id: "wildlife", label: "Wildlife" },
  fish: { id: "wildlife", label: "Wildlife" }, invertebrate: { id: "wildlife", label: "Wildlife" },
};

const sections: [keyof SpeciesProfile, string][] = [
  ["physical", "Physical characteristics"], ["habitat", "Habitat"], ["distribution", "Distribution"],
  ["diet", "Diet"], ["reproduction", "Life cycle and breeding"], ["importance", "Ecological importance"],
  ["facts", "Interesting facts"], ["uses", "Food and other uses"], ["medicinal", "Documented medicinal use"],
  ["cultivation", "Planting and cultivation"], ["threats", "Major threats"], ["conservation", "Conservation efforts"],
];

export default async function SpeciesPage({ params }: Props) {
  const s = getSpecies((await params).speciesSlug);
  if (!s) notFound();
  const profile = speciesProfiles[s.id] ?? {};
  const group = categoryOf[s.group];
  const roles = getSymbolRoles(s.id);
  const related = getRelatedSpecies(s);
  const relatedStories = stories.filter((story) => story.speciesIds.includes(s.id));
  const referenceIds = [
    ...s.referenceIds,
    ...(s.status ? [s.status.referenceId] : []),
    ...Object.values(profile).flat().map((item) => item.referenceId),
    ...[s.endemic, s.rare].flatMap((item) => (item ? [item.referenceId] : [])),
    ...roles.map((r) => r.symbol.referenceId),
  ];

  return (
    <Container className="space-y-10 py-8 lg:py-12">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: group.label, href: `/categories/${group.id}` }, { label: s.name }]} />
      <header className="grid items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-14">
        <div className="min-w-0 space-y-4">
          <h1 className="text-title break-words">{s.name}</h1>
          <p className="font-serif text-subheading text-muted-foreground italic">{s.scientificName ?? <span className="font-sans text-base not-italic">Scientific name not in the cited sources</span>}</p>
          <p className="text-lead">{s.note}</p>
          <SaveButton itemKey={`species:${s.id}`} name={s.name} showLabel />
          {s.status
            ? <div><StatusBadge status={s.status.code} /><p className="mt-2 text-sm">IUCN category, assessed or changed {s.status.assessed}.</p><SourceLink id={s.status.referenceId} className="mt-1" /></div>
            : <p className="text-sm font-semibold">IUCN Red List category not confirmed here.</p>}
        </div>
        <Photo id={s.photoId} fallbackAlt={s.name} priority className={s.photoId ? "aspect-[4/3]" : "aspect-[16/9]"} sizes="(min-width: 1024px) 58vw, 100vw" />
      </header>

      <SplitLayout
        aside={
          <FactList title="At a glance" facts={[
            { term: "Group", value: <Link href={`/categories/${group.id}`} className="underline">{group.label}</Link> },
            { term: "Recorded in", value: <ul>{s.recordedIn.map((id) => <li key={id}><Link href={`/countries/${id}`} className="underline">{getCountry(id)?.name}</Link></li>)}</ul> },
            { term: "Native status", value: s.native ? "Native, as stated by the cited source" : "Not confirmed by the sources read" },
            { term: "Endemic", value: s.endemic?.text },
            { term: "Described as rare", value: s.rare?.text },
            { term: "National symbol", value: roles.length ? <ul>{roles.map((r) => <li key={`${r.country.id}-${r.symbol.kind}`}>{r.country.name}: national {r.symbol.kind}{r.symbol.basis === "unverified" && " (unverified)"}</li>)}</ul> : undefined },
            { term: "Local names", value: profile.localNames?.map((n) => n.text).join("; ") },
            ...(profile.taxonomy ?? []).map((item) => ({ term: item.rank, value: item.text })),
            ...(s.scientificName ? [{ term: "Name check", value: nameCheck(getTaxonomyCheck(s.id)) }] : []),
          ]} />
        }
      >
        <div className="space-y-10">
          {sections.map(([key, title]) => profile[key] && (
            <Block key={key} id={key} title={title}>
              {key === "medicinal" && <p className="mb-4 max-w-2xl text-sm font-semibold">This records what a source reports. It is not medical advice; do not use any plant as a remedy on the strength of this page.</p>}
              <CitedText items={profile[key]} />
            </Block>
          ))}
          {sections.every(([key]) => !profile[key]) && <p className="max-w-2xl border-t pt-8 text-muted-foreground">The sources read so far record this species but give no further detail. Nothing has been filled in.</p>}
          {relatedStories.length > 0 && <Block id="stories" title="Related stories"><StoryLinks stories={relatedStories} /></Block>}
          <References ids={referenceIds} />
        </div>
      </SplitLayout>

      {related.length > 0 && <Block id="related" title="Related species"><SpeciesGrid species={related} /></Block>}
    </Container>
  );
}
