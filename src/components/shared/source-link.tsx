import { ExternalLink } from "lucide-react";
import { getReference } from "@/data/references";
import { cn } from "@/lib/utils";

export function SourceLink({ id, className }: { id: string; className?: string }) {
  const ref = getReference(id);
  return (
    <a href={ref.url} target="_blank" rel="noopener noreferrer" data-source className={cn("relative z-10 inline-flex items-start gap-1 text-xs underline underline-offset-2", className)}>
      <span>Source: {ref.publisher}, “{ref.title}”{ref.level === "secondary" && " (secondary)"}<span className="sr-only">, opens in a new tab</span></span>
      <ExternalLink aria-hidden className="mt-0.5 size-3 shrink-0" />
    </a>
  );
}
