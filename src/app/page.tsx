import Link from "next/link";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

/** Temporary. The real homepage is Phase 3. */
export default function HomePage() {
  return (
    <Section>
      <h1 className="max-w-4xl text-display">{siteConfig.tagline}</h1>
      <p className="mt-6 max-w-xl text-lead text-muted-foreground">The homepage is not built yet. The design system is ready to review.</p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/design-system">View the design system</Link>
      </Button>
    </Section>
  );
}
