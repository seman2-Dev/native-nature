"use client";

import { toast } from "sonner";
import { BookmarkButton } from "@/components/shared/bookmark-button";
import { useCollection } from "@/hooks/use-collection";
import { toggleSaved } from "@/lib/collection-store";

export function SaveButton({ itemKey, name, className, showLabel }: { itemKey: string; name: string; className?: string; showLabel?: boolean }) {
  const collection = useCollection();
  const toggle = () => {
    if (!toggleSaved(itemKey)) toast.error("This browser would not store your collection. It will be lost when you close the tab.");
  };
  return <BookmarkButton name={name} saved={collection?.keys.includes(itemKey) ?? false} onToggle={toggle} disabled={!collection} className={className} showLabel={showLabel} />;
}
