/* eslint-disable @next/next/no-img-element -- tiny local SVGs need no optimisation */
import { countryCodes } from "@/data/countries";
import { cn } from "@/lib/utils";

export function Flag({ countryId, className }: { countryId: string; className?: string }) {
  return <img src={`/flags/${countryCodes[countryId]}.svg`} alt="" width={40} height={30} loading="lazy" className={cn("h-auto w-10 rounded-plate border", className)} />;
}
