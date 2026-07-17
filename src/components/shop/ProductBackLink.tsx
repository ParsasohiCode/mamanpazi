"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function ProductBackLink() {
  const { t, dir } = useLanguage();
  return (
    <Link
      href="/shop"
      className="inline-flex text-sm text-limoo/60 transition-colors hover:text-bg-charcoal"
    >
      {dir === "rtl" ? `${t.nav.shop} →` : `← ${t.nav.shop}`}
    </Link>
  );
}
