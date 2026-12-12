"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { getImage } from "@/data/images";
import { HeroArt } from "./hero-art";

const slides = [
  { scene: "flowers", photoId: "water-lilies", title: "Discover Earth's hidden flowers", text: "Meet the flowers that countries choose to stand for them." },
  { scene: "fruits", photoId: "jackfruit", title: "Explore the fruits of every nation", text: "Follow national symbols and native ranges, and see where the two differ." },
  { scene: "leaves", photoId: "rainforest", title: "Protect our endangered plants", text: "Learn which species are under threat, with a source for every status." },
  { scene: "forest", photoId: "sundarbans", title: "Journey through the world's forests", text: "From mangroves to temperate rainforest, start with the places themselves." },
] as const;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const auto = playing && !held && !reduced;
  const [failed, setFailed] = useState<string[]>([]);
  const slide = slides[index]!;
  const photo = getImage(slide.photoId)!;
  const showPhoto = !failed.includes(photo.id);
  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  useEffect(() => {
    if (!auto) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => clearTimeout(timer);
  }, [auto, index]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-roledescription="carousel"
        aria-label="Highlights"
        className="bg-deep text-deep-foreground"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
      >
        <div className="grid lg:min-h-[42rem] lg:grid-cols-[5fr_7fr]">
          <div className="relative order-1 h-72 overflow-hidden sm:h-[28rem] lg:order-2 lg:h-auto">
            <AnimatePresence initial={false}>
              <motion.div key={slide.scene} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ opacity: { duration: 0.7 }, scale: { duration: reduced ? 0 : 6, ease: "easeOut" } }}>
                {/* The illustration sits underneath and shows if the photo cannot load. */}
                <HeroArt scene={slide.scene} />
                {showPhoto && <Image src={photo.url} alt={photo.alt} fill priority={index === 0} sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" onError={() => setFailed((f) => [...f, photo.id])} />}
              </motion.div>
            </AnimatePresence>
            <p className="absolute right-3 bottom-3 max-w-[calc(100%-1.5rem)] rounded-plate bg-deep px-2 py-1 text-xs">
              {showPhoto ? (
                <>{photo.caption}. Photo: <a className="underline" href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">{photo.credit}</a>, <a className="underline" href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a></>
              ) : "Illustration, not a photograph"}
            </p>
          </div>
          <Container className="order-2 flex flex-col justify-center gap-6 py-10 lg:order-1 lg:py-16">
            <div aria-live={auto ? "off" : "polite"} className="min-h-[11rem] sm:min-h-[10rem] lg:min-h-[19rem]">
              <motion.div key={index} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`} initial={{ y: 16 }} animate={{ y: 0 }} transition={{ duration: 0.5 }}>
                {index === 0 ? <h1 className="text-title xl:text-display">{slide.title}</h1> : <h2 className="text-title xl:text-display">{slide.title}</h2>}
                <p className="mt-5 max-w-lg text-lead">{slide.text}</p>
              </motion.div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" variant="sun"><Link href="/#categories">Explore nature</Link></Button>
              <Button asChild size="lg" variant="outline" className="border-deep-foreground"><Link href="/#endangered">Discover endangered species</Link></Button>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <Button variant="ghost" size="icon" aria-label="Previous slide" onClick={() => go(-1)}><ChevronLeft aria-hidden /></Button>
              {slides.map((s, i) => (
                <button key={s.scene} type="button" aria-label={`Show slide ${i + 1}: ${s.title}`} aria-current={i === index} onClick={() => setIndex(i)} className="grid size-8 place-items-center">
                  <span className={cn("h-2 rounded-pill transition-all", i === index ? "w-6 bg-sun" : "w-2 bg-deep-foreground/60")} />
                </button>
              ))}
              <Button variant="ghost" size="icon" aria-label="Next slide" onClick={() => go(1)}><ChevronRight aria-hidden /></Button>
              {!reduced && (
                <Button variant="ghost" size="icon" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>
                  {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
                </Button>
              )}
            </div>
          </Container>
        </div>
      </section>
    </MotionConfig>
  );
}
