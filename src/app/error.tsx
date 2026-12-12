"use client";

import { TriangleAlert } from "lucide-react";
import { Section } from "@/components/layout/section";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Section>
      <h1 className="sr-only">Something went wrong</h1>
      <EmptyState icon={TriangleAlert} title="This page could not be shown" description="Try again. If it keeps happening, reload the browser." action={<Button onClick={reset}>Try again</Button>} />
    </Section>
  );
}
