"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES } from "@/lib/foodImages";

export function HowItWorks() {
  const { t, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = usePrefersReducedMotion();

  return (
    <section
      ref={ref}
      className="relative overflow-x-clip bg-bg-charcoal text-bg-cream"
    >
      <div className="grid lg:grid-cols-2">
        <motion.div
          className="relative min-h-[15rem] sm:min-h-[20rem] lg:min-h-full"
          initial={reduced ? false : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : undefined}
          transition={{ duration: 0.8 }}
        >
                <BrandImage
            src={FOOD_IMAGES.ghormehSabzi}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-bg-charcoal/25" aria-hidden />
        </motion.div>

        <div
          className="relative py-[clamp(3rem,8vw,5rem)]"
          style={{ paddingInline: "var(--site-gutter)" }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              background:
                "radial-gradient(ellipse at 80% 0%, color-mix(in srgb, var(--saffron) 45%, transparent), transparent 55%)",
            }}
            aria-hidden
          />
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={`relative ${dir === "rtl" ? "text-right" : "text-left"}`}
          >
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl">
              {t.howItWorks.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-bg-cream/70 sm:mt-4 sm:text-base">
              {t.howItWorks.subtitle}
            </p>
          </motion.div>

          <ol className="relative mt-10 space-y-8 sm:mt-14 sm:space-y-10">
            {t.howItWorks.steps.map((step, i) => (
              <motion.li
                key={step.title}
                initial={reduced ? false : { opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  delay: reduced ? 0 : 0.12 * i,
                  duration: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={dir === "rtl" ? "text-right" : "text-left"}
              >
                <span className="font-display text-3xl text-saffron/90 tabular-nums sm:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-display text-xl sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-bg-cream/65">
                  {step.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
