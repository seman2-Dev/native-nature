import * as React from "react";

export function SectionHeading({ title, description, action, id }: { title: string; description?: string; action?: React.ReactNode; id?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-2xl">
        <h2 id={id} className="text-heading">{title}</h2>
        {description && <p className="mt-3 text-lead opacity-85">{description}</p>}
      </div>
      {action}
    </div>
  );
}
