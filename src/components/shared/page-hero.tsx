import * as React from "react";
import { Container } from "@/components/layout/container";
import { Breadcrumb, type Crumb } from "@/components/ui/breadcrumb";
import { SmartImage } from "./smart-image";

/** Page opener for country, species, category and story pages. Text never sits on the photo. */
export function PageHero({ title, subtitle, crumbs, image, actions }: {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  crumbs?: Crumb[];
  image: { src?: string; alt: string };
  actions?: React.ReactNode;
}) {
  return (
    <header className="bg-secondary">
      <Container className="grid items-center gap-8 py-8 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-12">
        <div className="min-w-0 space-y-5">
          {crumbs && <Breadcrumb items={crumbs} />}
          <h1 className="text-title break-words">{title}</h1>
          {subtitle && <div className="text-lead text-muted-foreground">{subtitle}</div>}
          {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </div>
        <SmartImage {...image} priority sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[4/3] rounded-plate lg:aspect-[3/2]" />
      </Container>
    </header>
  );
}
