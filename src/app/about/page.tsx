import type { Metadata } from "next";
import { TextPage } from "@/components/layout/text-page";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { images } from "@/data/images";
import { references } from "@/data/references";

export const metadata: Metadata = pageMetadata("About and sources", `What ${siteConfig.name} is and where its facts come from.`, "/about");

export default function AboutPage() {
  return (
    <TextPage title="About and sources">
      <p>{siteConfig.name} is a frontend portfolio project about national symbols, native species and conservation. It is not run by a research institution.</p>
      <h2>How to read the facts</h2>
      <p>Each fact links to the page it came from. Sources are graded: primary (IUCN, UNESCO, government), institution (scholarly body or museum) and secondary (news or encyclopedia). A conservation category appears only where IUCN, or a museum reporting IUCN, was read. Pages were read on the date shown and may have changed.</p>
      <h2>Sources</h2>
      <ul>
        {references.map((r) => (
          <li key={r.id}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a>, {r.publisher} ({r.level}, accessed {r.accessedAt})</li>
        ))}
      </ul>
      <h2>Artwork and map data</h2>
      <p>Hero illustrations are original to this project. Flags are from flag-icons (MIT licence). Map boundaries are from Natural Earth via world-atlas. Photographs are used under the Pexels License. The subject and place of each are as its uploader describes them:</p>
      <ul>
        {images.map((p) => <li key={p.id}><a href={p.sourceUrl} target="_blank" rel="noopener noreferrer">{p.caption}</a>, by {p.credit}</li>)}
      </ul>
    </TextPage>
  );
}
