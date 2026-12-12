import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** A toggle's look and semantics. SaveButton connects it to the collection. */
export function BookmarkButton({ name, saved, onToggle, className, showLabel, disabled }: {
  name: string; saved: boolean; onToggle: () => void; className?: string; showLabel?: boolean; disabled?: boolean;
}) {
  return (
    <Button variant="secondary" size={showLabel ? "default" : "icon"} aria-pressed={saved} aria-label={`Save ${name}`} onClick={onToggle} disabled={disabled}
      className={cn("disabled:opacity-100", saved && "bg-sun text-on-accent hover:bg-sun/85", className)}>
      <Bookmark aria-hidden className={cn(saved && "fill-current")} />
      {showLabel && "Save"}
    </Button>
  );
}
