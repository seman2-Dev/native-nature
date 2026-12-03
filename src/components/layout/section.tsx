import * as React from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

const tones = { plain: "", cream: "bg-secondary", deep: "bg-deep text-deep-foreground" } as const;

export function Section({ tone = "plain", className, children, ...props }: React.ComponentProps<"section"> & { tone?: keyof typeof tones }) {
  return (
    <section className={cn("py-16 sm:py-20 lg:py-28", tones[tone], className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}
