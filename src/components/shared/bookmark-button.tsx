"use client";

import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Presentation only. LocalStorage wiring arrives in Phase 5. */
export function BookmarkButton({ name, saved, onToggle, className }: { name: string; saved: boolean; onToggle: () => void; className?: string }) {
  return (
    <Button variant="secondary" size="icon" aria-pressed={saved} aria-label={`Save ${name}`} onClick={onToggle} className={cn(saved && "bg-sun text-on-accent hover:bg-sun/85", className)}>
      <Bookmark aria-hidden className={cn(saved && "fill-current")} />
    </Button>
  );
}
