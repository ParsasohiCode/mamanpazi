"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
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
  const [menuPath, setMenuPath] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const reduced = usePrefersReducedMotion();
  const { scrollY } = useScroll();

  // Close mobile menu on navigation (React-recommended render-time adjust)
  if (pathname !== menuPath) {
    setMenuPath(pathname);
    if (mobileOpen) setMobileOpen(false);
  }

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 16);
  });

  useLockBodyScroll(mobileOpen);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "safe-px px-3 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-4",
          "transition-[padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          scrolled ? "sm:pt-[max(0.4rem,env(safe-area-inset-top))]" : "",
        )}
      >
        {/* Floating liquid-glass capsule — iOS vibrancy */}
        <div
          className={cn(
            "iphone-tint pointer-events-auto relative mx-auto max-w-6xl overflow-hidden",
            "rounded-[1.35rem] sm:rounded-[1.6rem]",
            "transition-[background,box-shadow,border-radius] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            scrolled && "iphone-tint-scrolled rounded-2xl sm:rounded-[1.35rem]",
          )}
        >
          {/* Specular sheen — reads like Apple liquid glass */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-60"
            style={{
              background:
                "linear-gradient(180deg, color-mix(in srgb, #fff 38%, transparent) 0%, transparent 100%)",
            }}
            aria-hidden
          />
          <div
            className="iphone-tint-rim pointer-events-none absolute inset-0 rounded-[inherit]"
            aria-hidden
          />

          <div
            className={cn(
              "relative flex items-center justify-between gap-2 px-2.5 py-1.5 sm:gap-3 sm:px-3 sm:py-2 md:px-4",
            )}
          >
            {/* Mobile: menu + brand */}
            <div
              className={cn(
                "flex min-w-0 flex-1 items-center gap-1.5 md:hidden",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <button
                type="button"
                className="iphone-tint-chip touch-manipulation flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-bg-charcoal active:scale-[0.96]"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                aria-label={mobileOpen ? t.common.close : t.common.menu}
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
              <Link
                href="/"
                className="font-display truncate text-lg text-bg-charcoal sm:text-xl"
              >
                {t.brand}
              </Link>
            </div>

            {/* Desktop: brand + nav */}
            <div
              className={cn(
                "hidden min-w-0 flex-1 items-center gap-3 lg:gap-5 md:flex",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <Link
                href="/"
                className="font-display shrink-0 text-xl text-bg-charcoal lg:text-2xl"
              >
                {t.brand}
              </Link>
              <nav
                className={cn(
                  "flex items-center gap-0.5",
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
                        "touch-manipulation relative rounded-full px-2.5 py-2 text-sm transition-colors lg:px-3.5",
                        active
                          ? "text-bg-charcoal"
                          : "text-limoo/70 hover:text-bg-charcoal",
                      )}
                    >
                      {active ? (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-saffron/30"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      ) : null}
                      <span className="relative z-10">{t.nav[link.key]}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Actions */}
            <div
              className={cn(
                "iphone-tint-chip flex shrink-0 items-center gap-0.5 rounded-full p-0.5 sm:p-1",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <button
                type="button"
                onClick={toggleLocale}
                className="touch-manipulation rounded-full px-3 py-2.5 text-xs font-medium text-limoo transition-colors hover:bg-white/30 active:scale-[0.96]"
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
                className="touch-manipulation relative flex h-11 w-11 items-center justify-center rounded-full text-bg-charcoal transition-colors hover:bg-white/30 active:scale-[0.96]"
                aria-label={t.nav.cart}
                id="cart-icon"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                <AnimateCartBadge count={totalCount} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav"
            className="iphone-tint pointer-events-auto fixed inset-x-3 z-50 overflow-hidden rounded-2xl sm:inset-x-4 md:hidden"
            style={{
              top: "calc(4.25rem + env(safe-area-inset-top, 0px))",
            }}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.98 }
            }
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile"
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-1/3 opacity-50"
              style={{
                background:
                  "linear-gradient(180deg, color-mix(in srgb, #fff 32%, transparent), transparent)",
              }}
              aria-hidden
            />
            <ul className="relative flex flex-col p-2">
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
                        "touch-manipulation block rounded-xl px-4 py-3.5 text-base active:bg-white/20",
                        active
                          ? "bg-saffron/25 text-bg-charcoal"
                          : "text-limoo/85",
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
