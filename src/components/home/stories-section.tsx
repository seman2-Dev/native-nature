"use client";

import { SaveButton } from "@/components/collection/save-button";
import Link from "next/link";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { SourceLink } from "@/components/shared/source-link";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { stories } from "@/data/stories";

export function StoriesSection() {
  return (
    <Section id="stories" aria-labelledby="stories-title">
      <SectionHeading id="stories-title" title="Nature stories" description="Short reads, each statement linked to its source. Summaries written for this site." action={<Button asChild variant="outline"><Link href="/stories">View all stories</Link></Button>} />
      <ul className="divide-y border-y">
        {stories.map((s) => (
          <li key={s.id} className="grid items-center gap-3 py-6 md:grid-cols-[12rem_minmax(0,1fr)_auto] md:gap-8">
            <p className="text-sm font-bold text-emerald">{s.topic}</p>
            <div><h3 className="text-subheading">{s.title}</h3><p className="mt-1 text-muted-foreground">{s.excerpt}</p></div>
            <div className="flex flex-wrap items-center gap-4">
            <Dialog>
              <DialogTrigger asChild><Button variant="outline" aria-label={`Read story: ${s.title}`}>Read story</Button></DialogTrigger>
              <DialogContent className="max-w-xl">
                <DialogTitle>{s.title}</DialogTitle>
                <DialogDescription>{s.topic}</DialogDescription>
                <div className="mt-5 space-y-4">
                  {s.paragraphs.map((p) => <div key={p.text}><p className="font-serif text-lg">{p.text}</p><SourceLink id={p.referenceId} /></div>)}
                </div>
              </DialogContent>
            </Dialog>
            <Link href={`/stories/${s.id}`} aria-label={`Full page: ${s.title}`} className="text-sm font-bold underline underline-offset-4">Full page</Link>
            <SaveButton itemKey={`story:${s.id}`} name={s.title} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
