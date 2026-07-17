"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  useLiteScrollEffects,
  usePrefersReducedMotion,
} from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES, LANDING_DISHES, type FoodDishId } from "@/lib/foodImages";

/** Sopranos-style sticky stack: each dish pins, then softens as the next slides over. */
export function StickyCuisine() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const introRef = useRef<HTMLElement>(null);
  const introInView = useInView(introRef, { once: true, margin: "-12% 0px" });

  return (
    <div id="cuisine" className="scroll-mt-24 sm:scroll-mt-28">
      <section
        ref={introRef}
        className="safe-px px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-28"
      >
        <div
          className={`mx-auto max-w-3xl ${
            dir === "rtl" ? "text-right" : "text-left"
          }`}
        >
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={introInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs font-medium tracking-[0.22em] text-saffron uppercase sm:tracking-[0.28em]"
          >
            {t.cuisineStory.eyebrow}
          </motion.p>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={introInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.06, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 font-display text-3xl text-bg-charcoal text-balance sm:text-4xl md:text-5xl"
          >
            {t.cuisineStory.title}
          </motion.h2>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={introInView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-limoo/75 sm:mt-5 sm:text-base md:text-lg"
          >
            {t.cuisineStory.body}
          </motion.p>
        </div>
      </section>

      <div className="relative">
        {LANDING_DISHES.map((dish, index) => (
          <StickyDishPanel
            key={dish.id}
            dishId={dish.id}
            momentKey={dish.momentKey}
            href={dish.shopHref}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

function StickyDishPanel({
  dishId,
  momentKey,
  href,
  index,
}: {
  dishId: FoodDishId;
  momentKey: "rice" | "ghormeh" | "chicken" | "herbs";
  href: string;
  index: number;
}) {
  const { t, dir } = useLanguage();
  const lite = useLiteScrollEffects();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, lite ? 0.94 : 0.88]);
  const brightness = useTransform(scrollYProgress, [0, 1], [1, 0.55]);
  const blurPx = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const filter = useMotionTemplate`brightness(${brightness}) blur(${blurPx}px)`;
  const copyY = useTransform(scrollYProgress, [0, 0.4], [0, lite ? -16 : -36]);
  const copyOpacity = useTransform(
    scrollYProgress,
    [0, 0.35],
    [1, lite ? 0.35 : 0],
  );

  const copy = t.hero.moments[momentKey];

  return (
    <section
      ref={ref}
      className="sticky top-0 h-[100svh] min-h-[480px] overflow-hidden md:h-[100dvh] md:min-h-[520px]"
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        className="absolute inset-0 origin-center"
        style={lite ? { scale } : { scale, filter }}
      >
        <BrandImage
          src={FOOD_IMAGES[dishId]}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          priority={index === 0}
          loading={index === 0 ? "eager" : "lazy"}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(33,23,18,0.78) 0%, rgba(33,23,18,0.2) 48%, rgba(33,23,18,0.35) 100%)",
          }}
          aria-hidden
        />
      </motion.div>

      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className={`relative z-10 flex h-full flex-col justify-end px-4 pb-16 sm:px-6 sm:pb-16 md:px-12 md:pb-24 ${
          dir === "rtl" ? "items-end text-right" : "items-start text-left"
        }`}
      >
        <div className="max-w-xl">
          <p className="text-[0.65rem] font-medium tracking-[0.22em] text-saffron uppercase sm:text-xs sm:tracking-[0.28em]">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(LANDING_DISHES.length).padStart(2, "0")}
          </p>
          <h3 className="mt-3 font-display text-3xl text-bg-cream text-balance sm:text-4xl md:text-6xl">
            {copy.title}
          </h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-bg-cream/75 sm:mt-4 sm:text-base md:text-lg">
            {copy.body}
          </p>
          <Link
            href={href}
            className="touch-manipulation mt-6 inline-flex min-h-11 items-center text-sm font-medium text-saffron underline-offset-4 transition-colors hover:text-bg-cream hover:underline sm:mt-8"
          >
            {t.categories.cta}
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
