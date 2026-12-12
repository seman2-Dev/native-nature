import { SaveButton } from "@/components/collection/save-button";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Block, References } from "@/components/detail/block";
import { SpeciesGrid, StoryLinks } from "@/components/detail/cards";
import { Container } from "@/components/layout/container";
import { Flag } from "@/components/shared/flag";
import { Photo } from "@/components/shared/photo";
import { SourceLink } from "@/components/shared/source-link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { countries } from "@/data/countries";
import { images } from "@/data/images";
import { speciesProfiles } from "@/data/species-profiles";
import { stories } from "@/data/stories";
import { wonders } from "@/data/wonders";
import { getAwaitingStatus, getCountry, getSpeciesByCountry, getThreatened } from "@/lib/lookup";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ countrySlug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => countries.map((c) => ({ countrySlug: c.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCountry((await params).countrySlug);
  if (!c) return {};
  return pageMetadata(c.name, `${c.name}: national symbols, species and protected areas. ${c.intro.text}`, `/countries/${c.id}`, c.heroPhotoId);
}

const basisLabel = { official: "official", reference: "reference work", unverified: "unverified" } as const;

export default async function CountryPage({ params }: Props) {
  const c = getCountry((await params).countrySlug);
  if (!c) notFound();

  const recorded = getSpeciesByCountry(c.id);
  const inGroups = (...groups: string[]) => recorded.filter((s) => groups.includes(s.group));
  const speciesSections = [
    { id: "flowers", title: "Flowers", list: inGroups("flower") },
    { id: "trees", title: "Trees and other plants", list: inGroups("tree", "plant") },
    { id: "fruits", title: "Fruits", list: inGroups("fruit") },
    { id: "wildlife", title: "Mammals", list: inGroups("wildlife") },
    { id: "birds", title: "Birds", list: inGroups("bird") },
    { id: "reptiles", title: "Reptiles and amphibians", list: inGroups("reptile", "amphibian") },
    { id: "aquatic", title: "Fish and other aquatic animals", list: inGroups("fish", "invertebrate") },
  ].filter((section) => section.list.length);
  // Komodo is a lizard recorded under general wildlife, so the heading must not call it a mammal.
  const wildlife = speciesSections.find((section) => section.id === "wildlife");
  if (wildlife?.list.some((s) => s.id === "komodo-dragon")) wildlife.title = "Mammals and other wildlife";
  const medicinal = recorded.filter((s) => speciesProfiles[s.id]?.medicinal);
  const endemic = recorded.filter((s) => s.endemic);
  const confirmed = getThreatened().filter((s) => s.recordedIn.includes(c.id));
  const unconfirmed = getAwaitingStatus().filter((s) => s.recordedIn.includes(c.id));
  const places = wonders.filter((w) => w.countryId === c.id);
  const related = stories.filter((s) => s.countryIds.includes(c.id));
  const gallery = images.filter((i) => i.country === c.id && i.id !== c.heroPhotoId);
  const contents = [
    { id: "symbols", title: "National symbols" },
    ...speciesSections,
    ...(medicinal.length ? [{ id: "medicinal", title: "Medicinal plants" }] : []),
    ...(endemic.length ? [{ id: "endemic", title: "Endemic species" }] : []),
    ...(confirmed.length + unconfirmed.length ? [{ id: "endangered", title: "Species under threat" }] : []),
    ...(places.length ? [{ id: "wonders", title: "Natural wonders" }] : []),
    ...(related.length ? [{ id: "stories", title: "Stories" }] : []),
  ];
  const referenceIds = [c.intro.referenceId, ...c.symbols.map((s) => s.referenceId), ...recorded.flatMap((s) => s.referenceIds), ...recorded.flatMap((s) => Object.values(speciesProfiles[s.id] ?? {}).flat().map((item) => item.referenceId)), ...places.map((p) => p.referenceId)];

  return (
    <>
      <header className="bg-secondary">
        <Container className="grid items-center gap-8 py-8 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-12">
          <div className="min-w-0 space-y-5">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Countries", href: "/#countries" }, { label: c.name }]} />
            <div className="flex items-center gap-4"><Flag countryId={c.id} className="w-16" /><h1 className="text-title break-words">{c.name}</h1></div>
            <SaveButton itemKey={`country:${c.id}`} name={c.name} showLabel />
            <p className="text-lead">{c.intro.text}</p>
            <SourceLink id={c.intro.referenceId} />
          </div>
          <Photo id={c.heroPhotoId} fallbackAlt={`Landscape of ${c.name}`} priority className="aspect-[4/3] lg:aspect-[3/2]" sizes="(min-width: 1024px) 58vw, 100vw" />
        </Container>
      </header>

      <Container className="space-y-14 py-12">
        <nav aria-label="On this page">
          <ul className="flex flex-wrap gap-2">
            {contents.map((item) => <li key={item.id}><a href={`#${item.id}`} className="block rounded-pill border border-input px-4 py-2 text-sm hover:bg-accent">{item.title}</a></li>)}
          </ul>
        </nav>
        <Block id="symbols" title="National symbols">
          <p className="mb-4 max-w-2xl text-muted-foreground">A national symbol is a choice a country makes. It does not show that a species is native.</p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.symbols.map((s) => (
              <li key={`${s.kind}-${s.name}`} className="rounded-plate border bg-card p-4">
                <p className="text-sm font-bold">National {s.kind}</p>
                <p className="font-serif text-lg">{s.speciesId ? <Link href={`/species/${s.speciesId}`} className="underline underline-offset-4">{s.name}</Link> : s.name}</p>
                {s.scientificName && <p className="font-serif text-muted-foreground italic">{s.scientificName}</p>}
                <p className="mt-1 text-sm text-muted-foreground">Basis: {basisLabel[s.basis]}</p>
                <SourceLink id={s.referenceId} className="mt-2" />
              </li>
            ))}
          </ul>
          {c.symbolNote && <p className="mt-4 text-sm text-muted-foreground">{c.symbolNote}</p>}
        </Block>

        {speciesSections.map((section) => (
          <Block key={section.id} id={section.id} title={section.title}><SpeciesGrid species={section.list} /></Block>
        ))}

        {medicinal.length > 0 && (
          <Block id="medicinal" title="Medicinal plants">
            <p className="mb-4 max-w-2xl text-muted-foreground">Plants with a medicinal use recorded by a source. This is not medical advice.</p>
            <ul className="divide-y border-y">
              {medicinal.map((s) => (
                <li key={s.id} className="py-3"><Link href={`/species/${s.id}#medicinal`} className="font-serif text-lg underline underline-offset-4">{s.name}</Link><p className="text-sm">{speciesProfiles[s.id]!.medicinal![0]!.text}</p></li>
              ))}
            </ul>
          </Block>
        )}

        {endemic.length > 0 && (
          <Block id="endemic" title="Endemic species">
            <p className="mb-4 max-w-2xl text-muted-foreground">Listed only where a source says the species lives nowhere else. The place named may be smaller than the country.</p>
            <ul className="divide-y border-y">
              {endemic.map((s) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-3"><Link href={`/species/${s.id}`} className="font-serif text-lg underline underline-offset-4">{s.name}</Link><span className="text-sm">{s.endemic!.text}</span></li>
              ))}
            </ul>
          </Block>
        )}

        {(confirmed.length > 0 || unconfirmed.length > 0) && (
          <Block id="endangered" title="Species under threat">
            <ul className="divide-y border-y">
              {[...confirmed, ...unconfirmed].map((s) => (
                <li key={s.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <Link href={`/species/${s.id}`} className="font-serif text-lg underline underline-offset-4">{s.name}</Link>
                  <span className="text-sm">{s.status ? `IUCN: ${s.status.code} (${s.status.assessed})` : "Red List category not confirmed"}</span>
                </li>
              ))}
            </ul>
          </Block>
        )}

        {places.length > 0 && (
          <Block id="wonders" title="Natural wonders">
            <ul className="space-y-10">
              {places.map((p) => (
                <li key={p.id} id={`wonder-${p.id}`} className="grid scroll-mt-24 gap-6 lg:grid-cols-2">
                  <Photo id={p.photoId} fallbackAlt={p.name} className="aspect-[16/9]" sizes="(min-width: 1024px) 50vw, 100vw" />
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-subheading">{p.name}</h3>
                      <SaveButton itemKey={`wonder:${p.id}`} name={p.name} />
                    </div>
                    <p className="mt-2">{p.text}</p>
                    <ul className="mt-3 list-disc space-y-1 pl-4">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                    {p.threats.length > 0 && <p className="mt-3 text-sm"><strong>Threats:</strong> {p.threats.join(", ")}.</p>}
                    <SourceLink id={p.referenceId} className="mt-3" />
                  </div>
                </li>
              ))}
            </ul>
          </Block>
        )}

        {places.length > 0 && (
          <Block id="ecosystems" title="Ecosystems and habitats">
            <ul className="flex flex-wrap gap-2">
              {places.flatMap((p) => p.habitats.map((h) => <li key={`${p.id}-${h}`}><a href={`#wonder-${p.id}`} className="block rounded-pill border border-input px-4 py-2 text-sm hover:bg-accent">{h} <span className="text-muted-foreground">({p.name})</span></a></li>))}
            </ul>
          </Block>
        )}

        {gallery.length > 0 && (
          <Block id="photos" title="Photographs">
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((image) => <li key={image.id}><Photo id={image.id} fallbackAlt={image.alt} className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" /></li>)}
            </ul>
          </Block>
        )}

        {related.length > 0 && <Block id="stories" title="Related stories"><StoryLinks stories={related} /></Block>}
        <References ids={referenceIds} />

        <nav aria-label="Other countries" className="border-t pt-8">
          <h2 className="mb-4 text-subheading">Other countries</h2>
          <ul className="flex flex-wrap gap-2">
            {countries.filter((other) => other.id !== c.id).map((other) => <li key={other.id}><Link href={`/countries/${other.id}`} className="block rounded-pill border border-input px-4 py-2 text-sm hover:bg-accent">{other.name}</Link></li>)}
          </ul>
        </nav>
      </Container>
    </>
  );
}
