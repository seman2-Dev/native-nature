"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";
import { toast } from "sonner";
import { CardGrid, SplitLayout } from "@/components/layout/layouts";
import { Section } from "@/components/layout/section";
import { BookmarkButton } from "@/components/shared/bookmark-button";
import { EmptyState } from "@/components/shared/empty-state";
import { FactList } from "@/components/shared/fact-list";
import { FeatureTile } from "@/components/shared/feature-tile";
import { FilterBar } from "@/components/shared/filter-bar";
import { SectionHeading } from "@/components/shared/section-heading";
import { SpeciesCard } from "@/components/shared/species-card";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { IUCN_STATUSES, type IucnStatus } from "@/types/conservation";

const colours = [
  ["Deep botanical", "bg-deep text-deep-foreground"], ["Forest (primary)", "bg-primary text-primary-foreground"],
  ["Natural white", "bg-background"], ["Soft cream", "bg-secondary"], ["Warm beige", "bg-beige"],
  ["Fresh leaf", "bg-leaf text-on-accent"], ["Botanical yellow", "bg-sun text-on-accent"],
  ["Coral", "bg-coral text-on-accent"], ["Floral pink", "bg-blossom text-on-accent"],
] as const;

const mapColours = [["Water", "bg-map-water"], ["Land", "bg-map-land"], ["Has content", "bg-map-available"], ["Selected", "bg-map-selected"]] as const;

const samples = [
  { name: "Sample flower", sci: "Flos exemplaris", status: "LC" },
  { name: "Sample tree", sci: "Arbor exemplaris", status: "VU" },
  { name: "Sample bird", sci: "Avis exemplaris", status: "EN" },
  { name: "Sample orchid with a much longer common name", sci: "Orchis exemplaris longissima", status: "CR" },
] satisfies { name: string; sci: string; status: IucnStatus }[];

export function Showcase() {
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const toggle = (name: string) =>
    setSaved((prev) => {
      const next = new Set(prev);
      if (!next.delete(name)) next.add(name);
      return next;
    });

  return (
    <>
      <Section aria-labelledby="colour">
        <SectionHeading id="colour" title="Colour" description="Greens carry structure. The four accents are surfaces with dark text on them." />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {colours.map(([name, cls]) => (
            <li key={name} className={`flex aspect-[4/3] items-end rounded-plate border p-3 text-sm font-semibold ${cls}`}>{name}</li>
          ))}
        </ul>
        <h3 className="mt-10 mb-3 text-subheading">Map</h3>
        <ul className="flex flex-wrap gap-4">
          {mapColours.map(([name, cls]) => (
            <li key={name} className="flex items-center gap-2 text-sm"><span aria-hidden className={`size-8 rounded-plate border border-input ${cls}`} />{name}</li>
          ))}
        </ul>
      </Section>

      <Section tone="cream" aria-labelledby="type">
        <SectionHeading id="type" title="Type" description="Newsreader for headings, scientific names and reading. Figtree for the interface." />
        <div className="space-y-5">
          <p className="font-serif text-display">Mangrove forests</p>
          <p className="font-serif text-title">Rivers and wetlands</p>
          <p className="font-serif text-heading">Native flowers</p>
          <p className="font-serif text-subheading italic">Scientificum nomen</p>
          <p className="max-w-xl text-lead">Lead text introduces a country or species in a sentence or two.</p>
          <p className="max-w-xl">Body text is set in Figtree at 16 pixels with open line spacing for comfortable reading.</p>
        </div>
      </Section>

      <Section aria-labelledby="controls">
        <SectionHeading id="controls" title="Controls" />
        <div className="flex flex-wrap items-center gap-3">
          <Button>Explore nature</Button>
          <Button variant="sun">See endangered species</Button>
          <Button variant="secondary">Load more</Button>
          <Button variant="outline">Clear filters</Button>
          <Button variant="ghost">Cancel</Button>
          <Button variant="link">View all countries</Button>
          <Button disabled>Unavailable</Button>
          <Button variant="outline" onClick={() => toast.success("Sample notification")}>Show notification</Button>
          <Dialog>
            <DialogTrigger asChild><Button variant="outline">Open dialog</Button></DialogTrigger>
            <DialogContent>
              <DialogTitle>Clear your collection?</DialogTitle>
              <DialogDescription>This removes every saved species from this browser.</DialogDescription>
              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <DialogClose asChild><Button variant="ghost">Keep collection</Button></DialogClose>
                <DialogClose asChild><Button variant="destructive">Clear collection</Button></DialogClose>
              </div>
            </DialogContent>
          </Dialog>
          <Sheet>
            <SheetTrigger asChild><Button variant="outline">Open side panel</Button></SheetTrigger>
            <SheetContent>
              <SheetTitle className="font-serif text-subheading">Side panel</SheetTitle>
              <p className="mt-3">Used for mobile navigation, filters and map details.</p>
            </SheetContent>
          </Sheet>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          <Badge>Native</Badge><Badge variant="leaf">Native tree</Badge><Badge variant="sun">National symbol</Badge>
          <Badge variant="coral">Rare</Badge><Badge variant="blossom">Flower</Badge><Badge variant="outline">Unverified</Badge>
        </div>
        <div className="mt-10">
          <FilterBar label="Sample species filters">
            <div className="space-y-1.5"><Label htmlFor="q">Search</Label><Input id="q" placeholder="Common or scientific name" /></div>
            <div className="space-y-1.5">
              <Label htmlFor="status">Conservation status</Label>
              <Select>
                <SelectTrigger id="status"><SelectValue placeholder="Any status" /></SelectTrigger>
                <SelectContent>{Object.entries(IUCN_STATUSES).map(([code, name]) => <SelectItem key={code} value={code}>{name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sort">Sort by</Label>
              <Select defaultValue="az">
                <SelectTrigger id="sort"><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="az">Name, A to Z</SelectItem><SelectItem value="za">Name, Z to A</SelectItem></SelectContent>
              </Select>
            </div>
            <Button variant="outline">Clear filters</Button>
          </FilterBar>
        </div>
      </Section>

      <Section tone="deep" aria-labelledby="status-title">
        <SectionHeading id="status-title" title="Conservation status" description="The nine IUCN Red List categories. Each shows its code and full name." />
        <ul className="flex flex-wrap gap-3">
          {(Object.keys(IUCN_STATUSES) as IucnStatus[]).map((code) => <li key={code}><StatusBadge status={code} /></li>)}
        </ul>
      </Section>

      <Section aria-labelledby="cards">
        <SectionHeading id="cards" title="Species cards" description="Laid out like herbarium sheets, with the name label under the mounted photo." />
        <CardGrid>
          {samples.map((s) => (
            <li key={s.name}>
              <SpeciesCard name={s.name} scientificName={s.sci} status={s.status} origin="Sample country" href="#cards" image={{ alt: s.name }}
                action={<BookmarkButton name={s.name} saved={saved.has(s.name)} onToggle={() => toggle(s.name)} />} />
            </li>
          ))}
        </CardGrid>
      </Section>

      <Section tone="cream" aria-labelledby="tiles">
        <SectionHeading id="tiles" title="Country and category tiles" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {(["leaf", "sun", "coral", "blossom"] as const).map((color, i) => (
            <FeatureTile key={color} color={color} title={["Forests", "Fruits", "Birds", "Flowers"][i]!} description="A short introduction to this collection." href="#tiles" image={{ alt: "Sample collection" }} />
          ))}
        </div>
      </Section>

      <Section aria-labelledby="reading">
        <SectionHeading id="reading" title="Detail page layout" />
        <SplitLayout aside={<FactList title="Classification" facts={[{ term: "Scientific name", value: <i>Flos exemplaris</i> }, { term: "Type", value: "Sample plant" }, { term: "Status", value: <StatusBadge status="NE" /> }]} />}>
          <div className="prose-nature">
            <p>Story and species text uses a narrow reading column. This paragraph is sample copy that shows the line length and spacing.</p>
            <h3>Habitat</h3>
            <p>Subheadings divide long entries, and <a href="#reading">links stay underlined</a>.</p>
            <blockquote>A pull quote is marked with a leaf-green rule.</blockquote>
          </div>
        </SplitLayout>
      </Section>

      <Section aria-labelledby="states" className="pt-0">
        <SectionHeading id="states" title="Empty and loading states" />
        <div className="grid gap-6 lg:grid-cols-2">
          <EmptyState icon={Bookmark} title="No saved species yet" description="Use the bookmark button on any species to keep it here." action={<Button>Browse species</Button>} />
          <Card>
            <CardHeader><Skeleton className="h-7 w-1/2" /></CardHeader>
            <CardContent className="space-y-3"><Skeleton className="h-40" /><Skeleton className="h-4" /><Skeleton className="h-4 w-2/3" /></CardContent>
          </Card>
        </div>
      </Section>
    </>
  );
}
