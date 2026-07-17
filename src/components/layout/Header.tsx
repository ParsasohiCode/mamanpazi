"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCartStore } from "@/stores/cartStore";
import { useCartHydrated } from "@/hooks/useCartHydrated";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";
import { HeaderNav } from "./HeaderNav";

const MOBILE_LINKS = [
  { href: "/", key: "home" as const },
  { href: "/shop", key: "shop" as const },
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
  { href: "/account", key: "account" as const },
];

const MOBILE_SHOP = [
  { href: "/shop?category=rice", en: "Rice & grains", fa: "برنج و غلات" },
  { href: "/shop?category=saffron", en: "Saffron", fa: "زعفران" },
  { href: "/shop?category=spices", en: "Spices & herbs", fa: "ادویه و گیاهان" },
  { href: "/shop?category=sweets", en: "Homemade table", fa: "سفره خونگی" },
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
        )}
      >
        {/* Single floating liquid-glass capsule — original look */}
        <div
          className={cn(
            "iphone-tint pointer-events-auto relative mx-auto max-w-6xl overflow-visible",
            "rounded-[1.35rem] sm:rounded-[1.6rem]",
            "transition-[background,box-shadow,border-radius] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            scrolled && "iphone-tint-scrolled rounded-2xl sm:rounded-[1.35rem]",
          )}
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-[inherit] opacity-60"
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
                className="pressable iphone-tint-chip touch-manipulation flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-bg-charcoal"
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
              <HeaderNav />
            </div>

            {/* Lang + cart chip — inside glass, like before */}
            <div
              className={cn(
                "iphone-tint-chip flex shrink-0 items-center gap-0.5 rounded-full p-0.5 sm:p-1",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <button
                type="button"
                onClick={toggleLocale}
                className="pressable touch-manipulation rounded-full px-3 py-2.5 text-xs font-medium text-limoo transition-colors hover:bg-white/30"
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
                className="pressable touch-manipulation relative flex h-11 w-11 items-center justify-center rounded-full text-bg-charcoal transition-colors hover:bg-white/30"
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
            className="iphone-tint pointer-events-auto fixed inset-x-3 z-50 max-h-[min(80dvh,32rem)] overflow-y-auto rounded-2xl sm:inset-x-4 md:hidden"
            style={{
              top: "calc(4.25rem + env(safe-area-inset-top, 0px))",
            }}
            initial={
              reduced ? { opacity: 1 } : { opacity: 0, y: -8, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }
            }
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile"
          >
            <ul className="relative flex flex-col p-2">
              {MOBILE_LINKS.map((link) => {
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
              <li className="mx-3 my-2 border-t border-limoo/15" />
              {MOBILE_SHOP.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "touch-manipulation block rounded-xl px-4 py-2.5 text-sm text-limoo/80 active:bg-white/20",
                      dir === "rtl" && "text-right",
                    )}
                    onClick={() => setMobileOpen(false)}
                  >
                    {locale === "fa" ? item.fa : item.en}
                  </Link>
                </li>
              ))}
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
