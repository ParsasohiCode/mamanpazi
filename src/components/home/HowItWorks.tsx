"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import { motion, useInView } from "framer-motion";
import { Package, ShoppingBag, Truck } from "lucide-react";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES } from "@/lib/foodImages";
import { AnimatedComfortIcon } from "./AnimatedComfortIcon";
import { cn } from "@/lib/utils";

const STEP_ICONS = [ShoppingBag, Package, Truck] as const;

export function HowItWorks() {
  const { t, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = usePrefersReducedMotion();
  const isRtl = dir === "rtl";

  return (
    <section
      ref={ref}
      className="relative overflow-x-clip bg-[color-mix(in_srgb,var(--peach)_22%,var(--bg-cream))]"
    >
      {/* Force LTR grid so we can place image/text with order without double-flip. */}
      <div className="grid lg:grid-cols-2" dir="ltr">
        <motion.div
          className={cn(
            "relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-full",
            isRtl ? "lg:order-2" : "lg:order-1",
          )}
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
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, color-mix(in srgb, var(--bg-charcoal) 35%, transparent), transparent 55%)",
            }}
            aria-hidden
          />
        </motion.div>

        <div
          dir={dir}
          className={cn(
            "relative mx-auto w-full max-w-[var(--site-max)] py-9 sm:py-[clamp(2.75rem,7vw,4.5rem)] lg:max-w-none",
            isRtl ? "lg:order-1" : "lg:order-2",
          )}
          style={{ paddingInline: "var(--site-gutter)" }}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="text-start"
          >
            <h2 className="font-display text-[1.65rem] leading-tight text-bg-charcoal sm:text-4xl">
              {t.howItWorks.title}
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-limoo/70 sm:mt-3 sm:text-base">
              {t.howItWorks.subtitle}
            </p>
          </motion.div>

          <ol className="relative mt-7 space-y-5 sm:mt-10 sm:space-y-8">
            {t.howItWorks.steps.map((step, i) => {
              const Icon = STEP_ICONS[i]!;
              return (
                <motion.li
                  key={step.title}
                  initial={reduced ? false : { opacity: 0, y: 22 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{
                    delay: reduced ? 0 : 0.1 * i,
                    duration: 0.55,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex gap-3 text-start sm:gap-4"
                >
                  <AnimatedComfortIcon
                    Icon={Icon}
                    active={inView}
                    delay={i * 0.4}
                    className="shrink-0 !h-11 !w-11 sm:!h-14 sm:!w-14"
                  />
                  <div className="min-w-0 pt-0.5">
                    <h3 className="text-[0.9375rem] font-medium leading-snug text-bg-charcoal sm:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-limoo/65">
                      {step.body}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
