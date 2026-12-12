import * as React from "react";
import Link from "next/link";
import type { IucnStatus } from "@/types/conservation";
import { cn } from "@/lib/utils";
import { DemoFlag } from "./demo-flag";
import { SmartImage } from "./smart-image";
import { StatusBadge } from "./status-badge";

/**
 * The signature element: a herbarium sheet. The photo is mounted with a margin,
 * and a ruled label underneath names the specimen.
 */
export function SpeciesCard({ name, scientificName, href, image, status, origin, action, demo, children, media }: {
  name: string;
  scientificName?: string;
  /** Omit until a details page exists. */
  href?: string;
  children?: React.ReactNode;
  image: { src?: string; alt: string };
  /** Replaces the default image, for credited photos. */
  media?: React.ReactNode;
  status?: IucnStatus;
  origin?: string;
  action?: React.ReactNode;
  /** Marks the card as made-up sample content. */
  demo?: boolean;
}) {
  return (
    <article className={cn("group relative flex h-full flex-col rounded-plate border bg-card p-2.5", href && "transition-shadow hover:shadow-lift")}>
      {media ?? <SmartImage {...image} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] rounded-plate" />}
      <div className="mt-2.5 flex grow flex-col gap-2 border border-input/60 p-3.5">
        {demo && <DemoFlag />}
        <h3 className="text-subheading">
          {/* The ::after stretches the link over the card without nesting buttons inside it. */}
          {href ? <Link href={href} className="after:absolute after:inset-0 group-hover:underline underline-offset-4">{name}</Link> : name}
        </h3>
        {scientificName
          ? <p className="font-serif text-muted-foreground italic">{scientificName}</p>
          : <p className="text-sm text-muted-foreground">Scientific name not in the cited source</p>}
        {children}
        {(origin || status) && (
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-sm">
            {origin && <span>{origin}</span>}
            {status && <StatusBadge status={status} />}
          </div>
        )}
      </div>
      {action && <div className="absolute top-5 right-5 z-10">{action}</div>}
    </article>
  );
}
