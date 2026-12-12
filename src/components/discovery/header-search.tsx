"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { catalog } from "@/lib/catalog";
import { search } from "@/lib/search";
import { SearchBox } from "./search-box";

const suggest = (query: string) => search(catalog, query).slice(0, 6).map(({ key, title, label, href }) => ({ key, title, label, href }));

export function HeaderSearch({ className }: { className?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const close = () => {
    setOpen(false);
    setQuery("");
  };
  const submit = (value: string) => {
    close();
    router.push(value.trim() ? `/search?q=${encodeURIComponent(value.trim())}` : "/search");
  };
  const none = query.trim() && suggest(query).length === 0;

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? setOpen(true) : close())}>
      <DialogTrigger asChild><Button variant="ghost" size="icon" className={className} aria-label="Search"><Search aria-hidden /></Button></DialogTrigger>
      <DialogContent className="top-[8dvh] max-w-xl translate-y-0">
        <DialogTitle>Search</DialogTitle>
        <DialogDescription className="mb-4">Countries, species, places, stories and categories.</DialogDescription>
        <SearchBox label="What are you looking for?" value={query} onChange={setQuery} onSubmit={submit} getSuggestions={suggest} onNavigate={close} inline />
        <p aria-live="polite" className="mt-3 text-sm">{none ? "No suggestions. Press Enter to search anyway." : ""}</p>
        <Link href={query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search"} onClick={close} className="mt-2 inline-block text-sm font-bold underline underline-offset-4">
          {query.trim() ? "See all results" : "Browse and filter everything"}
        </Link>
      </DialogContent>
    </Dialog>
  );
}
