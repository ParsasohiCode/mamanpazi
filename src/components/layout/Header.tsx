"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCartStore } from "@/stores/cartStore";
import { useCartHydrated } from "@/hooks/useCartHydrated";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", key: "home" as const },
  { href: "/shop", key: "shop" as const },
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
  { href: "/account", key: "account" as const },
];

export function Header() {
  const { t, locale, toggleLocale, dir } = useLanguage();
  const pathname = usePathname();
  const openCart = useCartStore((s) => s.openCart);
  const items = useCartStore((s) => s.items);
  const hydrated = useCartHydrated();
  const totalCount = hydrated
    ? items.reduce((sum, i) => sum + i.quantity, 0)
    : 0;
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduced = usePrefersReducedMotion();

  useLockBodyScroll(mobileOpen);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <nav
          className={cn(
            "hidden items-center gap-1 rounded-full border border-border/50 bg-bg-cream/80 px-2 py-1.5 shadow-warm backdrop-blur-md md:flex",
            dir === "rtl" && "flex-row-reverse",
          )}
          aria-label="Primary"
        >
          {LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-full px-3.5 py-1.5 text-sm transition-colors",
                  active
                    ? "text-bg-charcoal"
                    : "text-limoo/70 hover:text-bg-charcoal",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-saffron/25"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">{t.nav[link.key]}</span>
              </Link>
            );
          })}
        </nav>

        <div
          className={cn(
            "flex items-center gap-2 md:hidden",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border/50 bg-bg-cream/80 text-bg-charcoal shadow-warm backdrop-blur-md"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.common.close : t.common.menu}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
          <Link href="/" className="font-display text-lg text-bg-charcoal">
            {t.brand}
          </Link>
        </div>

        <div
          className={cn(
            "flex items-center gap-2 rounded-full border border-border/50 bg-bg-cream/80 p-1.5 shadow-warm backdrop-blur-md",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-full px-3 py-1.5 text-xs font-medium text-limoo hover:bg-muted"
            aria-label={t.common.language}
          >
            {locale === "en" ? "فا" : "EN"}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openCart();
            }}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-bg-charcoal hover:bg-muted"
            aria-label={t.nav.cart}
            id="cart-icon"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            <AnimateCartBadge count={totalCount} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            className="pointer-events-auto fixed inset-x-0 top-[4.5rem] z-50 mx-5 overflow-hidden rounded-2xl border border-border/50 bg-bg-cream/95 shadow-lift backdrop-blur-md md:hidden"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile"
          >
            <ul className="flex flex-col p-2">
              {LINKS.map((link) => {
                const active =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "block rounded-xl px-4 py-3 text-sm",
                        active
                          ? "bg-saffron/20 text-bg-charcoal"
                          : "text-limoo/80",
                        dir === "rtl" && "text-right",
                      )}
                      onClick={() => setMobileOpen(false)}
                    >
                      {t.nav[link.key]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function AnimateCartBadge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <motion.span
      key={count}
      initial={{ scale: 0.5, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="absolute -top-0.5 -end-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-sumac px-1 text-[10px] font-semibold text-bg-cream tabular-nums"
    >
      {count}
    </motion.span>
  );
}
