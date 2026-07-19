"use client";

import { motion, useInView } from "framer-motion";
import { Gift, HeartHandshake, Soup, Truck } from "lucide-react";
import { useRef } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { AnimatedComfortIcon } from "./AnimatedComfortIcon";

const ICONS = [Truck, Soup, HeartHandshake, Gift] as const;

export function HomeComforts() {
  const { t, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8% 0px" });
  const reduced = usePrefersReducedMotion();

  return (
    <section
      ref={ref}
      className="relative overflow-x-clip border-y border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-[color-mix(in_srgb,var(--peach)_28%,var(--bg-cream))]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 15% 0%, color-mix(in srgb, var(--saffron) 18%, transparent), transparent 45%), radial-gradient(ellipse at 90% 100%, color-mix(in srgb, var(--apricot) 22%, transparent), transparent 40%)",
        }}
        aria-hidden
      />

      <div className="relative mf-section-inner px-[var(--site-gutter)] py-9 sm:py-14">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className={`text-[0.6875rem] font-medium tracking-[0.16em] text-saffron uppercase sm:tracking-[0.2em] ${
            dir === "rtl" ? "text-right" : "text-left"
          }`}
        >
          {t.comforts.eyebrow}
        </motion.p>

        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 sm:mt-9 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4 lg:gap-6">
          {t.comforts.items.map((item, i) => {
            const Icon = ICONS[i]!;
            return (
              <motion.li
                key={item.title}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : undefined}
                transition={{
                  delay: reduced ? 0 : 0.06 * i,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex min-w-0 flex-col ${
                  dir === "rtl" ? "items-end text-right" : "items-start text-left"
                }`}
              >
                <AnimatedComfortIcon
                  Icon={Icon}
                  active={inView}
                  delay={i * 0.35}
                  className="!h-12 !w-12 sm:!h-16 sm:!w-16"
                />
                <h3 className="mt-3 text-sm font-medium leading-snug text-bg-charcoal sm:mt-4 sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-limoo/70 sm:max-w-[16rem] sm:text-sm">
                  {item.body}
                </p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
