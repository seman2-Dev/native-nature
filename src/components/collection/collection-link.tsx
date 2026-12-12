"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCollection } from "@/hooks/use-collection";
import { cn } from "@/lib/utils";

export function CollectionLink({ className }: { className?: string }) {
  const count = useCollection()?.keys.length ?? 0;
  const current = usePathname() === "/my-collection";
  return (
    <Button asChild variant="ghost" size="icon" className={cn("relative", current && "bg-secondary", className)}>
      <Link href="/my-collection" aria-label={count ? `My collection, ${count} saved` : "My collection"} aria-current={current ? "page" : undefined}>
        <Bookmark aria-hidden />
        {count > 0 && <span aria-hidden className="absolute top-0 right-0 min-w-4 rounded-pill bg-sun px-1 text-center text-[0.65rem] leading-4 text-on-accent">{count}</span>}
      </Link>
    </Button>
  );
}
