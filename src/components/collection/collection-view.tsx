"use client";

import Link from "next/link";
import { useState } from "react";
import { Bookmark, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ContentCard } from "@/components/discovery/content-card";
import { Explorer } from "@/components/discovery/explorer";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useCollection } from "@/hooks/use-collection";
import { getCatalogItem } from "@/lib/catalog";
import { clearSaved, removeSaved } from "@/lib/collection-store";

function ClearButton({ count }: { count: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button variant="outline"><Trash2 aria-hidden />Clear collection</Button></DialogTrigger>
      <DialogContent>
        <DialogTitle>Clear your collection?</DialogTitle>
        <DialogDescription>This removes all {count} saved {count === 1 ? "item" : "items"} from this browser. It cannot be undone.</DialogDescription>
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <DialogClose asChild><Button variant="outline">Keep them</Button></DialogClose>
          <Button variant="destructive" onClick={() => { clearSaved(); setOpen(false); toast("Collection cleared."); }}>Remove all</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function CollectionView() {
  const collection = useCollection();
  if (!collection) return <div className="space-y-4"><p role="status" className="sr-only">Loading your collection</p><Skeleton className="h-8 w-40" /><Skeleton className="h-64 w-full" /></div>;

  const saved = collection.keys.flatMap((key) => getCatalogItem(key) ?? []); // in the order saved
  const items = saved.map((item) => ({
    ...item,
    suggestion: { key: item.key, title: item.title, label: item.label, href: item.href },
    node: <ContentCard item={item} action={<Button size="sm" variant="outline" aria-label={`Remove ${item.title}`} onClick={() => removeSaved(item.key)}><Trash2 aria-hidden />Remove</Button>} />,
  }));

  return (
    <div className="space-y-6">
      {collection.damaged && <p role="alert" className="rounded-plate border border-input bg-card p-4">Some saved data could not be read and was left out. It will be tidied the next time you save or remove something.</p>}
      {saved.length === 0 ? <h2 className="sr-only">Saved items</h2> : null}
      {saved.length === 0 ? (
        <EmptyState icon={Bookmark} title="Nothing saved yet" description="Use the bookmark button on any country, species, place, story or category."
          action={<div className="flex flex-wrap justify-center gap-3"><Button asChild><Link href="/search">Browse everything</Link></Button><Button asChild variant="outline"><Link href="/#countries">See countries</Link></Button></div>} />
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-lead" data-total>{saved.length} saved {saved.length === 1 ? "item" : "items"} in total</p>
            <ClearButton count={saved.length} />
          </div>
          <Explorer items={items} facets={["type"]} searchLabel="Search your collection" noun={["item shown", "items shown"]} />
        </>
      )}
    </div>
  );
}
