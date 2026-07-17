"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Footer() {
  const { t, dir } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-bg-cream px-4 py-12 sm:px-6 sm:py-14 md:px-12">
      <div
        className={`mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between ${
          dir === "rtl" ? "md:flex-row-reverse text-right" : "text-left"
        }`}
      >
        <div>
          <p className="font-display text-2xl text-bg-charcoal sm:text-3xl">
            {t.brand}
          </p>
          <p className="mt-2 max-w-sm text-sm text-limoo/70">{t.tagline}</p>
          <p className="mt-4 text-xs tracking-wide text-saffron uppercase">
            {t.footer.shipping}
          </p>
        </div>
        <div
          className={`flex flex-wrap gap-x-5 gap-y-3 text-sm text-limoo/70 ${
            dir === "rtl" ? "flex-row-reverse" : ""
          }`}
        >
          <Link
            href="/shop"
            className="touch-manipulation min-h-11 inline-flex items-center hover:text-bg-charcoal"
          >
            {t.nav.shop}
          </Link>
          <Link
            href="/about"
            className="touch-manipulation min-h-11 inline-flex items-center hover:text-bg-charcoal"
          >
            {t.nav.about}
          </Link>
          <Link
            href="/contact"
            className="touch-manipulation min-h-11 inline-flex items-center hover:text-bg-charcoal"
          >
            {t.nav.contact}
          </Link>
        </div>
      </div>
      <p
        className={`mx-auto mt-10 max-w-6xl text-xs text-limoo/45 ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        © {year} {t.brand}. {t.footer.rights}
      </p>
    </footer>
  );
}
