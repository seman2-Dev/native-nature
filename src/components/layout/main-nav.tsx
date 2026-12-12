"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { sections } from "@/config/navigation";
import { cn } from "@/lib/utils";

function useActive(): string {
  const pathname = usePathname();
  const [section, setSection] = useState("");

  useEffect(() => {
    if (pathname !== "/") return;
    const update = () => {
      let current = "";
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
      }
      setSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  if (pathname === "/about") return "about";
  if (pathname === "/search") return "search";
  return pathname === "/" ? section || "home" : "";
}

export function MainNav() {
  const active = useActive();
  const links = [{ id: "home", label: "Home", href: "/" }, ...sections.map((s) => ({ ...s, href: `/#${s.id}` })), { id: "about", label: "About", href: "/about" }];
  const item = (id: string) => cn("rounded-pill px-3 py-2 text-sm font-semibold hover:bg-accent", active === id && "bg-secondary underline underline-offset-4");

  return (
    <>
      <nav aria-label="Main" className="hidden xl:block">
        <ul className="flex items-center gap-1">
          {links.map((l) => <li key={l.id}><Link href={l.href} aria-current={active === l.id ? "location" : undefined} className={item(l.id)}>{l.label}</Link></li>)}
        </ul>
      </nav>
      <Sheet>
        <SheetTrigger asChild><Button variant="ghost" size="icon" className="order-last max-sm:size-9 xl:hidden" aria-label="Open menu"><Menu aria-hidden /></Button></SheetTrigger>
        <SheetContent>
          <SheetTitle className="font-serif text-subheading">Menu</SheetTitle>
          <nav aria-label="Main">
            <ul className="mt-4 grid gap-1">
              {[...links, { id: "search", label: "Search and filter", href: "/search" }, { id: "collection", label: "My collection", href: "/my-collection" }].map((l) => (
                <li key={l.id}><SheetClose asChild><Link href={l.href} aria-current={active === l.id ? "location" : undefined} className={cn("block", item(l.id))}>{l.label}</Link></SheetClose></li>
              ))}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
