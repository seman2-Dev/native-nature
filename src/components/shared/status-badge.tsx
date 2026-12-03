import { IUCN_STATUSES, type IucnStatus } from "@/types/conservation";
import { cn } from "@/lib/utils";

// Fixed in both themes so a status always looks the same. Code and name carry the meaning, not colour alone.
const styles: Record<IucnStatus, string> = {
  EX: "bg-[#111111] text-white",
  EW: "bg-[#4a2260] text-white",
  CR: "bg-[#a8161c] text-white",
  EN: "bg-[#f08a3c] text-[#1c1004]",
  VU: "bg-[#f6d33c] text-[#1c1604]",
  NT: "bg-[#cfe27a] text-[#161c04]",
  LC: "bg-[#17694a] text-white",
  DD: "bg-[#c9ccc6] text-[#161a15]",
  NE: "bg-white text-[#161a15]",
};

export function StatusBadge({ status, showName = true, className }: { status: IucnStatus; showName?: boolean; className?: string }) {
  const name = IUCN_STATUSES[status];
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-pill border border-input py-0.5 pr-3 pl-0.5 text-xs font-semibold", !showName && "pr-0.5", className)}>
      <span aria-hidden className={cn("grid h-6 min-w-8 place-items-center rounded-pill px-1.5 font-bold", styles[status])}>{status}</span>
      <span className={showName ? undefined : "sr-only"}>{name}</span>
    </span>
  );
}
