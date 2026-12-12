import Link from "next/link";
import { Sprout } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

/** Shown when a category has no entry with a reliable source. */
export function CategoryEmpty() {
  return (
    <>
      <h2 className="sr-only">Entries</h2>
      <EmptyState icon={Sprout} title="No verified entries yet" description="Nothing has a reliable enough source for this category, so nothing is listed."
        action={<Button asChild><Link href="/#categories">See other categories</Link></Button>} />
    </>
  );
}
