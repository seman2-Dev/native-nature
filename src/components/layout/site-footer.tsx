import Link from "next/link";
import { sections } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { countries } from "@/data/countries";
import { Container } from "./container";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-sans text-sm font-bold text-sun">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm">{links.map((l) => <li key={l.label}><Link href={l.href} className="underline-offset-4 hover:underline">{l.label}</Link></li>)}</ul>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-deep text-deep-foreground">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-serif text-subheading">{siteConfig.name}</p>
            <p className="mt-1">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-sm text-sm">A portfolio project about national symbols and native species. Check the linked sources, including the IUCN Red List, before relying on anything here.</p>
            <p className="mt-4 text-sm">Social accounts are not set up yet.</p>
          </div>
          <Column title="Explore" links={[...sections.map((s) => ({ label: s.label, href: `/#${s.id}` })), { label: "All countries", href: "/countries" }, { label: "All species", href: "/species" }, { label: "Endangered species list", href: "/endangered" }, { label: "All stories", href: "/stories" }, { label: "World map", href: "/explore/map" }, { label: "Search", href: "/search" }, { label: "My collection", href: "/my-collection" }, { label: "About", href: "/about" }]} />
          <Column title="Countries" links={countries.map((c) => ({ label: c.name, href: `/countries/${c.id}` }))} />
          <Column title="Categories" links={categories.map((c) => ({ label: c.name, href: `/categories/${c.id}` }))} />
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-deep-foreground/30 pt-6 text-sm">
          <p>© 2026 {siteConfig.name}</p>
          <ul className="flex gap-5">
            <li><Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link></li>
            <li><Link href="/terms" className="underline underline-offset-4">Terms</Link></li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
