"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandImage } from "@/components/ui/BrandImage";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    src: "/images/food/5972971930509839877.jpg",
    alt: "Homemade Persian dish",
  },
  {
    src: "/images/food/herb-kitchen.png",
    alt: "Persian herb kitchen pantry",
  },
  {
    src: "/images/food/5972947535095598519.jpg",
    alt: "Saffron chicken and rice",
  },
] as const;

const AUTO_MS = 4500;

/** Soft photo slider for the home hero — autoplay, swipe, saffron dots. */
export function HeroImageSlider({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const len = HERO_SLIDES.length;

  const go = useCallback(
    (next: number) => {
      setIndex(((next % len) + len) % len);
    },
    [len],
  );

  useEffect(() => {
    if (reduced || paused || len < 2) return;
    const id = window.setInterval(() => go(index + 1), AUTO_MS);
    return () => window.clearInterval(id);
  }, [go, index, len, paused, reduced]);

  function onTouchStart(e: React.TouchEvent) {
    touchX.current = e.touches[0]?.clientX ?? null;
    setPaused(true);
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchX.current == null) {
      setPaused(false);
      return;
    }
    const end = e.changedTouches[0]?.clientX ?? touchX.current;
    const delta = end - touchX.current;
    touchX.current = null;
    setPaused(false);
    if (Math.abs(delta) < 40) return;
    go(index + (delta < 0 ? 1 : -1));
  }

  const slide = HERO_SLIDES[index]!;

  return (
    <div
      className={cn("relative w-full", className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="pointer-events-none absolute -inset-3 rounded-[2rem] opacity-60 sm:-inset-5 sm:rounded-[2.5rem]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, color-mix(in srgb, var(--saffron) 26%, transparent) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div
        className={cn(
          "relative aspect-[4/3] overflow-hidden rounded-[1.35rem] sm:aspect-[5/4] sm:rounded-[1.75rem] lg:aspect-[4/3] lg:rounded-[2rem]",
          "border border-[color-mix(in_srgb,var(--bg-cream)_70%,white)]",
          "shadow-[0_28px_56px_-22px_color-mix(in_srgb,var(--limoo)_38%,transparent)]",
          "bg-[color-mix(in_srgb,var(--peach)_45%,var(--bg-cream))]",
        )}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured dishes"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={reduced ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: reduced ? 0.15 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <BrandImage
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              quality={88}
              className="object-cover"
              sizes="(max-width: 1024px) 85vw, 42vw"
            />
          </motion.div>
        </AnimatePresence>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-charcoal/20 via-transparent to-transparent"
          aria-hidden
        />

        <div
          className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2 sm:bottom-4"
          role="tablist"
          aria-label="Slides"
        >
          {HERO_SLIDES.map((s, i) => {
            const active = i === index;
            return (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Slide ${i + 1}`}
                onClick={() => go(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-bg-cream",
                  active
                    ? "w-6 bg-saffron"
                    : "w-2 bg-bg-cream/70 hover:bg-bg-cream",
                )}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
