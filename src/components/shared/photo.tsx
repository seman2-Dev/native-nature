import { getImage } from "@/data/images";
import { cn } from "@/lib/utils";
import { ImageCredit } from "./image-credit";
import { SmartImage } from "./smart-image";

/** A manifest photo with its caption and credit, or the labelled placeholder. */
export function Photo({ id, fallbackAlt, className, sizes, priority }: { id?: string; fallbackAlt: string; className?: string; sizes?: string; priority?: boolean }) {
  const image = getImage(id);
  if (!image?.url) return <SmartImage alt={fallbackAlt} className={cn("rounded-plate max-sm:aspect-[16/7]", className)} />;
  return (
    <figure>
      <SmartImage src={image.url} alt={image.alt} sizes={sizes} priority={priority} className={cn("rounded-plate", className)} />
      <figcaption className="mt-1.5 text-xs">
        {image.caption}
        <ImageCredit credit={{ author: image.credit, license: image.license, licenseUrl: image.licenseUrl, sourceUrl: image.sourceUrl }} />
      </figcaption>
    </figure>
  );
}
