import Link from "next/link";
import { cn } from "@/lib/utils";
import { DemoFlag } from "./demo-flag";
import { SmartImage } from "./smart-image";

const tabs = { leaf: "bg-leaf", sun: "bg-sun", coral: "bg-coral", blossom: "bg-blossom" } as const;

/** Country, category or story tile: photo first, with a solid colour block for the words. */
export function FeatureTile({ title, description, href, image, color = "leaf", meta, className, demo }: {
  title: string;
  description: string;
  href: string;
  image: { src?: string; alt: string };
  color?: keyof typeof tabs;
  meta?: string;
  className?: string;
  demo?: boolean;
}) {
  return (
    <article className={cn("group relative flex h-full flex-col overflow-hidden rounded-panel", className)}>
      <SmartImage {...image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3]" />
      <div className={cn("flex grow flex-col gap-2 p-5 text-on-accent", tabs[color])}>
        {demo && <DemoFlag>Demo data</DemoFlag>}
        <h3 className="text-subheading">
          <Link href={href} className="after:absolute after:inset-0 underline-offset-4 group-hover:underline">{title}</Link>
        </h3>
        <p>{description}</p>
        {meta && <p className="text-sm font-semibold">{meta}</p>}
      </div>
    </article>
  );
}
