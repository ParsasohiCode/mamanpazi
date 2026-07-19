"use client";

import { BrandImage } from "@/components/ui/BrandImage";
import { motion, useInView } from "framer-motion";
import { FormEvent, useRef, useState } from "react";
import { notifyAlert, notifyEmailSent } from "@/lib/notify";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { FOOD_IMAGES } from "@/lib/foodImages";
import { withRequest } from "@/stores/uiStore";

export function Newsletter() {
  const { t, dir } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = usePrefersReducedMotion();
  const [email, setEmail] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      notifyAlert(dir === "rtl" ? "ایمیل معتبر وارد کنید" : "Enter a valid email");
      return;
    }
    await withRequest(
      t.common.working,
      async () => {
        notifyEmailSent(t.newsletter.success);
        setEmail("");
      },
      "dots",
      600,
    );
  }

  return (
    <section
      ref={ref}
      className="mf-section !pt-6"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mf-section-inner grid overflow-hidden rounded-xl shadow-lift sm:rounded-[1.75rem] lg:grid-cols-2"
      >
        <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:min-h-[18rem]">
          <BrandImage
            src={FOOD_IMAGES.saffronChicken}
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
            loading="lazy"
          />
        </div>
        <div className="bg-[linear-gradient(145deg,#E2A227_0%,#c47a1c_45%,#9C3B2E_100%)] px-4 py-8 text-bg-cream sm:px-8 sm:py-12 lg:px-12 lg:py-16">
          <div className={dir === "rtl" ? "text-right" : "text-left"}>
            <h2 className="font-display text-[1.5rem] leading-tight sm:text-3xl lg:text-4xl">
              {t.newsletter.title}
            </h2>
            <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-bg-cream/80 sm:mt-3 sm:text-base">
              {t.newsletter.subtitle}
            </p>
          </div>

          <form
            onSubmit={onSubmit}
            className={`mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:gap-3 ${
              dir === "rtl" ? "sm:flex-row-reverse" : ""
            }`}
          >
            <label className="sr-only" htmlFor="newsletter-email">
              {t.newsletter.placeholder}
            </label>
            <input
              id="newsletter-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.newsletter.placeholder}
              className="min-h-12 flex-1 rounded-xl border-0 bg-bg-cream/95 px-4 text-base text-bg-charcoal placeholder:text-limoo/45 focus:outline-none focus:ring-2 focus:ring-bg-cream"
              dir="ltr"
            />
            <button
              type="submit"
              className="min-h-12 rounded-xl bg-bg-charcoal px-6 text-sm font-medium text-bg-cream transition-colors hover:bg-limoo active:bg-limoo/90"
            >
              {t.newsletter.cta}
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
