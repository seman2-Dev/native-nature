import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SpeciesLinkCard } from "@/components/detail/cards";
import { CategoryEmpty } from "@/components/categories/category-empty";
import { SaveButton } from "@/components/collection/save-button";
import { Explorer } from "@/components/discovery/explorer";
import { Container } from "@/components/layout/container";
import { Photo } from "@/components/shared/photo";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { categories } from "@/data/categories";
import { getCatalogItem } from "@/lib/catalog";
import { getCountryNames, getSpecies } from "@/lib/lookup";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ categorySlug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ categorySlug: c.id }));

const find = async (params: Props["params"]) => {
  const { categorySlug } = await params;
  return categories.find((c) => c.id === categorySlug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await find(params);
  return c ? pageMetadata(c.name, c.description, `/categories/${c.id}`, c.photoId) : {};
}

export default async function CategoryPage({ params }: Props) {
  const category = await find(params);
  if (!category) notFound();
  const items = category.entries.map((entry) => {
    const s = entry.speciesId ? getSpecies(entry.speciesId) : undefined;
    const wonderId = entry.href.split("#wonder-")[1];
    // The catalog item supplies the words to search and the facets to filter by.
    const source = getCatalogItem(s ? `species:${s.id}` : wonderId ? `wonder:${wonderId}` : "");
    return {
      key: entry.key,
      title: s?.name ?? entry.label,
      names: [entry.label, ...(source?.names ?? [])],
      keywords: [getCountryNames(entry.countryIds), ...(source?.keywords ?? [])],
      text: source?.text ?? [],
      facets: { country: entry.countryIds, habitat: source?.facets.habitat, status: source?.facets.status },
      suggestion: { key: entry.key, title: entry.label, label: s ? "Species" : wonderId ? "Natural wonder" : "Country page", href: entry.href },
      node: s ? <SpeciesLinkCard species={s} /> : (
        <article className="relative flex h-full flex-col gap-2 rounded-plate border bg-card p-4 hover:shadow-lift">
          <h3 className="text-subheading"><Link href={entry.href} className="after:absolute after:inset-0 underline-offset-4 hover:underline">{entry.label}</Link></h3>
          <p className="text-sm text-muted-foreground">{getCountryNames(entry.countryIds)}</p>
          {source && <div className="relative z-10 mt-auto flex justify-end"><SaveButton itemKey={source.key} name={source.title} /></div>}
        </article>
      ),
    };
  });

  return (
    <>
      <header className="bg-secondary">
        <Container className="grid items-center gap-8 py-8 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-12">
          <div className="min-w-0 space-y-5">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Categories", href: "/#categories" }, { label: category.name }]} />
            <h1 className="text-title break-words">{category.name}</h1>
            <p className="text-lead">{category.description}</p>
            <SaveButton itemKey={`category:${category.id}`} name={category.name} showLabel />
          </div>
          <Photo id={category.photoId} fallbackAlt={category.name} priority className="aspect-[16/9]" sizes="(min-width: 1024px) 58vw, 100vw" />
        </Container>
      </header>
      <Container className="space-y-12 py-12">
        {items.length ? <Explorer items={items} facets={["country", "habitat", "status"]} searchLabel={`Search ${category.name.toLowerCase()}`} noun={["entry", "entries"]} /> : (
          <CategoryEmpty />
        )}
        <nav aria-label="Related categories" className="border-t pt-8">
          <h2 className="mb-4 text-subheading">Other categories</h2>
          <ul className="flex flex-wrap gap-2">
            {categories.filter((c) => c.id !== category.id).map((c) => <li key={c.id}><Link href={`/categories/${c.id}`} className="block rounded-pill border border-input px-4 py-2 text-sm hover:bg-accent">{c.name}</Link></li>)}
          </ul>
        </nav>
      </Container>
    </>
  );
}
