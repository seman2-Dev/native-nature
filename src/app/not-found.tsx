import Link from "next/link";
import { Compass } from "lucide-react";
import { Section } from "@/components/layout/section";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section>
      <h1 className="sr-only">Page not found</h1>
      <EmptyState icon={Compass} title="Page not found" description="The address may be mistyped, or the page has moved." action={<Button asChild><Link href="/">Go to the homepage</Link></Button>} />
    </Section>
  );
}
