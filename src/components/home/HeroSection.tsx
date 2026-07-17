"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES, LANDING_DISHES } from "@/lib/foodImages";

export function HeroSection() {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "18%"]);
  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, reduced ? 1 : 1.08],
  );

  return (
    <>
      {/* Opening hero — full-bleed food, brand-led */}
      <section
        ref={heroRef}
        className="relative h-[100dvh] min-h-[560px] overflow-hidden"
        aria-label={t.brand}
      >
        <motion.div className="absolute inset-0" style={{ y: imageY, scale: imageScale }}>
          <Image
            src={FOOD_IMAGES.jeweledRice}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(33,23,18,0.72) 0%, rgba(33,23,18,0.25) 45%, rgba(33,23,18,0.35) 100%)",
          }}
          aria-hidden
        />

        <div
          className={`relative z-10 flex h-full flex-col justify-end px-6 pb-16 md:px-12 md:pb-20 ${
            dir === "rtl" ? "items-end text-right" : "items-start text-left"
          }`}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="font-display text-5xl text-bg-cream sm:text-6xl md:text-7xl">
              {t.brand}
            </p>
            <p className="mt-4 text-base leading-relaxed text-bg-cream/80 sm:text-lg">
              {t.tagline}
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-saffron px-7 text-sm font-medium text-bg-charcoal transition-colors hover:bg-saffron/90"
            >
              {t.nav.shop}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Dish chapters — photo storytelling */}
      {LANDING_DISHES.map((dish, i) => (
        <DishChapter
          key={dish.id}
          dishId={dish.id}
          momentKey={dish.momentKey}
          href={dish.shopHref}
          index={i}
        />
      ))}
    </>
  );
}

function DishChapter({
  dishId,
  momentKey,
  href,
  index,
}: {
  dishId: keyof typeof FOOD_IMAGES;
  momentKey: "rice" | "ghormeh" | "chicken" | "herbs";
  href: string;
  index: number;
}) {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const copy = t.hero.moments[momentKey];
  const flip = index % 2 === 1;

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-t border-border/20"
    >
      <div
        className={`mx-auto grid max-w-6xl items-center gap-0 md:grid-cols-2 ${
          flip && dir === "ltr" ? "md:[&>*:first-child]:order-2" : ""
        } ${flip && dir === "rtl" ? "" : ""} ${
          !flip && dir === "rtl" ? "md:[&>*:first-child]:order-2" : ""
        }`}
      >
        <motion.div
          className="relative aspect-[4/5] w-full md:aspect-auto md:min-h-[70vh]"
          initial={reduced ? false : { opacity: 0, scale: 1.04 }}
          animate={inView ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src={FOOD_IMAGES[dishId]}
            alt={copy.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>

        <motion.div
          className={`flex flex-col justify-center px-6 py-16 md:px-14 md:py-24 ${
            dir === "rtl" ? "text-right" : "text-left"
          }`}
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-medium tracking-[0.22em] text-saffron uppercase">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h2 className="mt-3 font-display text-4xl text-bg-charcoal md:text-5xl">
            {copy.title}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-limoo/75 md:text-lg">
            {copy.body}
          </p>
          <Link
            href={href}
            className="mt-8 inline-flex text-sm font-medium text-sumac underline-offset-4 hover:underline"
          >
            {t.categories.cta}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
