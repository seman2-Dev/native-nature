import * as React from "react";
import type { LucideIcon } from "lucide-react";

export function EmptyState({ icon: Icon, title, description, action }: { icon: LucideIcon; title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="grid justify-items-center gap-3 rounded-panel border border-dashed border-input px-6 py-14 text-center">
      <Icon aria-hidden className="size-10 text-emerald" strokeWidth={1.25} />
      <h3 className="text-subheading">{title}</h3>
      <p className="max-w-sm text-muted-foreground">{description}</p>
      {action}
    </div>
  );
}
