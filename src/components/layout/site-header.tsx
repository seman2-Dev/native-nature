import Link from "next/link";
import { Leaf } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "./container";
import { ThemeToggle } from "./theme-toggle";

/** Shell only. Navigation links arrive in Phase 3, when their routes exist. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-serif text-xl font-semibold">
          <span className="grid size-8 place-items-center rounded-pill bg-primary text-primary-foreground">
            <Leaf aria-hidden className="size-4" />
          </span>
          {siteConfig.name}
        </Link>
        <ThemeToggle />
      </Container>
    </header>
  );
}
