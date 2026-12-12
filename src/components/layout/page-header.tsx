import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Container } from "./container";

/** The shared top of every listing and tool page, so they read as one family. */
export function PageHeader({ title, lead, crumbs, facts }: { title: string; lead: string; crumbs: { label: string; href?: string }[]; facts?: string[] }) {
  return (
    <header className="border-b bg-secondary">
      <Container className="space-y-4 py-8 lg:py-12">
        <Breadcrumb items={[{ label: "Home", href: "/" }, ...crumbs]} />
        <h1 className="text-title break-words">{title}</h1>
        <p className="max-w-2xl text-lead">{lead}</p>
        {facts?.length ? <ul className="flex flex-wrap gap-2 pt-1" aria-label="At a glance">{facts.map((f) => <li key={f} className="rounded-pill border border-input bg-card px-3 py-1 text-sm font-semibold">{f}</li>)}</ul> : null}
      </Container>
    </header>
  );
}
