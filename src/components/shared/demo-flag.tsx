import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

/** Visible marker for anything that is not real content. */
export function DemoFlag({ children = "Demo data, not a real record", className }: { children?: React.ReactNode; className?: string }) {
  return (
    <p data-demo className={cn("inline-flex items-center gap-1.5 self-start rounded-plate border border-dashed border-on-accent bg-sun px-2 py-1 font-sans text-xs font-bold text-on-accent", className)}>
      <FlaskConical aria-hidden className="size-3.5 shrink-0" />
      {children}
    </p>
  );
}
