"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function Footer() {
  const { t, dir } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mf-section relative overflow-x-clip border-t border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] !py-12 sm:!py-14">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--peach) 28%, var(--bg-cream)), var(--bg-cream))",
        }}
        aria-hidden
      />
      <div
        className={`relative mf-section-inner flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${
          dir === "rtl" ? "lg:flex-row-reverse text-right" : "text-left"
        }`}
      >
        <div>
          <p
            className="flex items-center gap-2.5 font-display text-bg-charcoal"
            style={{ fontSize: "var(--text-h3)" }}
          >
            <BrandLogo href={false} size={40} alt="" />
            {t.brand}
          </p>
          <p className="mt-2 max-w-sm text-limoo/70">{t.tagline}</p>
          <p className="mt-4 text-caption tracking-wide text-saffron uppercase">
            {t.footer.shipping}
          </p>
        </div>
        <div
          className={`flex flex-wrap gap-x-5 gap-y-3 text-limoo/70 ${
            dir === "rtl" ? "flex-row-reverse" : ""
          }`}
        >
          <Link
            href="/shop"
            className="inline-flex min-h-[var(--touch)] items-center hover:text-bg-charcoal"
          >
            {t.nav.shop}
          </Link>
          <Link
            href="/about"
            className="inline-flex min-h-[var(--touch)] items-center hover:text-bg-charcoal"
          >
            {t.nav.about}
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[var(--touch)] items-center hover:text-bg-charcoal"
          >
            {t.nav.contact}
          </Link>
        </div>
      </div>
      <p
        className={`relative mf-section-inner mt-10 text-caption text-limoo/45 ${
          dir === "rtl" ? "text-right" : "text-left"
        }`}
      >
        © {year} {t.brand}. {t.footer.rights}
      </p>
    </footer>
  );
}
