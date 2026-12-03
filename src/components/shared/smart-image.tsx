"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Sprout } from "lucide-react";
import { cn } from "@/lib/utils";

type SmartImageProps = Omit<ImageProps, "src" | "fill" | "width" | "height"> & {
  src?: string;
  /** Wrapper classes. Set the aspect ratio or height here to avoid layout shift. */
  className?: string;
};

/** Fills its wrapper; shows a labelled placeholder when there is no usable photo. */
export function SmartImage({ src, alt, className, sizes = "100vw", ...props }: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();
  const usable = src && src !== failedSrc;

  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      {usable ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" onError={() => setFailedSrc(src)} {...props} />
      ) : (
        <div role="img" aria-label={`${alt} (photo not available)`} className="absolute inset-0 grid place-content-center justify-items-center gap-2 text-muted-foreground">
          <Sprout aria-hidden className="size-10" strokeWidth={1.25} />
          <span className="text-sm">Photo not available</span>
        </div>
      )}
    </div>
  );
}
