import { siteConfig } from "@/config/site";
import { Container } from "./container";

/** Shell only. Footer link groups arrive in Phase 3. */
export function SiteFooter() {
  return (
    <footer className="bg-deep text-deep-foreground">
      <Container className="py-12">
        <p className="font-serif text-subheading">{siteConfig.name}</p>
        <p className="mt-1">{siteConfig.tagline}</p>
      </Container>
    </footer>
  );
}
