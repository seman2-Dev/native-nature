import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge the custom type scale so `text-title` is not mistaken for a colour.
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ["display", "title", "heading", "subheading", "lead"], radius: ["plate", "control", "panel", "pill"], shadow: ["lift"] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
