import * as React from "react";
import { cn } from "@/lib/utils";

const widths = { narrow: "max-w-3xl", default: "max-w-7xl", wide: "max-w-[96rem]" } as const;

export function Container({ width = "default", className, ...props }: React.ComponentProps<"div"> & { width?: keyof typeof widths }) {
  return <div className={cn("mx-auto w-full px-4 sm:px-6 lg:px-10", widths[width], className)} {...props} />;
}
