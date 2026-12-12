import { geoNaturalEarth1, geoPath } from "d3-geo";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import atlas from "world-atlas/countries-110m.json";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { countries } from "@/data/countries";
import { getSpeciesByCountry, summarise } from "@/lib/lookup";
import { WorldMap } from "./world-map";

const WIDTH = 960;
const HEIGHT = 470;

/** Server component: paths are computed at build time, so no map library ships to the browser. */
export function MapPreview({ showFullMapLink = true }: { showFullMapLink?: boolean }) {
  const topology = atlas as unknown as Topology<{ countries: GeometryCollection }>;
  const shapes = feature(topology, topology.objects.countries).features.filter((f) => String(f.id) !== "010");
  const path = geoPath(geoNaturalEarth1().fitSize([WIDTH, HEIGHT], { type: "FeatureCollection", features: shapes })).digits(1);
  const listed = new Set(countries.map((c) => c.isoNumeric));

  return (
    <Section id="map" tone="cream" aria-labelledby="map-title">
      <SectionHeading id="map-title" title="Find a country on the map" description="Highlighted countries are in this collection." action={showFullMapLink ? <Button asChild variant="outline"><Link href="/explore/map">Open the full map page</Link></Button> : undefined} />
      <WorldMap
        width={WIDTH}
        height={HEIGHT}
        others={shapes.filter((f) => !listed.has(String(f.id))).map((f) => path(f) ?? "").join("")}
        countries={countries.map((c) => ({
          id: c.id,
          name: c.name,
          d: path(shapes.find((f) => String(f.id) === c.isoNumeric)!) ?? "",
          highlights: summarise(getSpeciesByCountry(c.id).map((s) => s.name)),
        }))}
      />
    </Section>
  );
}
