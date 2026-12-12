import Link from "next/link";
import { CollectionLink } from "@/components/collection/collection-link";
import { HeaderSearch } from "@/components/discovery/header-search";
import { Leaf } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "./container";
import { MainNav } from "./main-nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <Container className="flex h-16 items-center justify-between gap-1 sm:gap-2">
        <Link href="/" className="mr-auto flex items-center gap-2 font-serif text-base font-semibold sm:text-xl">
          <span className="grid size-8 place-items-center rounded-pill bg-primary text-primary-foreground max-[359px]:hidden"><Leaf aria-hidden className="size-4" /></span>
          {siteConfig.name}
        </Link>
        <MainNav />
        <HeaderSearch className="max-sm:size-9" />
        <CollectionLink className="max-sm:size-9" />
        <ThemeToggle />
      </Container>
    </header>
  );
}
