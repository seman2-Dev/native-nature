import { SaveButton } from "@/components/collection/save-button";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Block, References } from "@/components/detail/block";
import { SpeciesGrid, StoryLinks } from "@/components/detail/cards";
import { Container } from "@/components/layout/container";
import { Photo } from "@/components/shared/photo";
import { SourceLink } from "@/components/shared/source-link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { stories } from "@/data/stories";
import { getCountry, getSpecies } from "@/lib/lookup";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ storySlug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => stories.map((s) => ({ storySlug: s.id }));

const find = async (params: Props["params"]) => {
  const { storySlug } = await params;
  return stories.find((s) => s.id === storySlug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await find(params);
  return s ? pageMetadata(s.title, s.excerpt, `/stories/${s.id}`, s.coverPhotoId) : {};
}

export default async function StoryPage({ params }: Props) {
  const story = await find(params);
  if (!story) notFound();
  const related = story.speciesIds.flatMap((id) => getSpecies(id) ?? []);

  return (
    <Container className="space-y-10 py-8 lg:py-12">
      <article className="mx-auto max-w-3xl space-y-6">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Stories", href: "/#stories" }, { label: story.title }]} />
        <header className="space-y-3">
          <p className="text-sm font-bold text-emerald">{story.topic}</p>
          <h1 className="text-title">{story.title}</h1>
          <p className="text-lead text-muted-foreground">{story.excerpt}</p>
          <p className="text-sm text-muted-foreground">A short summary written for this site from the sources named below.</p>
          <SaveButton itemKey={`story:${story.id}`} name={story.title} showLabel />
        </header>
        <Photo id={story.coverPhotoId} fallbackAlt={story.title} priority className="aspect-[16/9]" sizes="(min-width: 800px) 768px, 100vw" />
        {story.paragraphs.map((p) => (
          <div key={p.text}>
            <p className="font-serif text-lg">{p.text}</p>
            <SourceLink id={p.referenceId} className="mt-1" />
          </div>
        ))}
        {story.photoIds.map((id) => <Photo key={id} id={id} fallbackAlt={story.title} className="aspect-[16/9]" sizes="(min-width: 800px) 768px, 100vw" />)}
        <p>Countries: {story.countryIds.map((id) => <Link key={id} href={`/countries/${id}`} className="mr-3 font-semibold underline underline-offset-4">{getCountry(id)?.name}</Link>)}</p>
        <References ids={story.paragraphs.map((p) => p.referenceId)} />
      </article>
      {related.length > 0 && <Block id="species" title="Species in this story"><SpeciesGrid species={related} /></Block>}
      <Block id="more" title="More stories"><StoryLinks stories={stories.filter((s) => s.id !== story.id)} /></Block>
    </Container>
  );
}
