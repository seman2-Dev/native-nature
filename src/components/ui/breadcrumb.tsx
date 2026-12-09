import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Route } from "next";
import { JsonLd } from "@/components/shared/json-ld";
import { siteConfig } from "@/config/site";

export interface Crumb {
  label: string;
  href?: Route | string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.label, ...(item.href ? { item: new URL(String(item.href), siteConfig.url).toString() } : {}) })),
      }} />
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight aria-hidden className="size-3.5" />}
            {item.href ? (
              <Link href={item.href} className="underline-offset-4 hover:underline">{item.label}</Link>
            ) : (
              <span aria-current="page" className="font-semibold text-foreground">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Route } from "next";

export interface Crumb {
  label: string;
  href?: Route | string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {index > 0 && <ChevronRight aria-hidden className="size-3.5" />}
            {item.href ? (
              <Link href={item.href} className="underline-offset-4 hover:underline">{item.label}</Link>
            ) : (
              <span aria-current="page" className="font-semibold text-foreground">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
