import * as React from "react";
import Link from "next/link";
import type { IucnStatus } from "@/types/conservation";
import { SmartImage } from "./smart-image";
import { StatusBadge } from "./status-badge";

/**
 * The signature element: a herbarium sheet. The photo is mounted with a margin,
 * and a ruled label underneath names the specimen.
 */
export function SpeciesCard({ name, scientificName, href, image, status, origin, action }: {
  name: string;
  scientificName: string;
  href: string;
  image: { src?: string; alt: string };
  status?: IucnStatus;
  origin?: string;
  action?: React.ReactNode;
}) {
  return (
    <article className="group relative flex h-full flex-col rounded-plate border bg-card p-2.5 transition-shadow hover:shadow-lift">
      <SmartImage {...image} sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/5] rounded-plate" />
      <div className="mt-2.5 flex grow flex-col gap-2 border border-input/60 p-3.5">
        <h3 className="text-subheading">
          {/* The ::after stretches the link over the card without nesting buttons inside it. */}
          <Link href={href} className="after:absolute after:inset-0 group-hover:underline underline-offset-4">{name}</Link>
        </h3>
        <p className="font-serif text-muted-foreground italic">{scientificName}</p>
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
