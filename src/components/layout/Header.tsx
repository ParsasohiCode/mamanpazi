"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  ShoppingBag,
  Info,
  Mail,
  User,
  UtensilsCrossed,
  Leaf,
  CakeSlice,
  Cherry,
  Soup,
  GlassWater,
  Menu,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { Suspense, useState } from "react";
import { AccountDrawer } from "@/components/account/AccountDrawer";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCartStore } from "@/stores/cartStore";
import { useCartHydrated } from "@/hooks/useCartHydrated";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { cn } from "@/lib/utils";
import { HeaderNav } from "./HeaderNav";

const MOBILE_LINKS = [
  { href: "/", key: "home" as const, Icon: Home },
  { href: "/shop", key: "shop" as const, Icon: ShoppingBag },
  { href: "/about", key: "about" as const, Icon: Info },
  { href: "/contact", key: "contact" as const, Icon: Mail },
];

const MOBILE_SHOP = [
  { href: "/shop?category=dishes", en: "Dishes", fa: "غذاها", Icon: UtensilsCrossed },
  { href: "/shop?category=fresh-herbs", en: "Fresh herbs", fa: "سبزیجات تازه", Icon: Leaf },
  { href: "/shop?category=desserts", en: "Desserts", fa: "دسرها", Icon: CakeSlice },
  { href: "/shop?category=jam", en: "Jam", fa: "مربا", Icon: Cherry },
  { href: "/shop?category=pickles-torshi", en: "Pickles / Torshi", fa: "ترشی", Icon: Soup },
  { href: "/shop?category=syrup", en: "Syrup", fa: "شربت", Icon: GlassWater },
];

/** Product detail URLs: /shop/some-slug (not /shop itself). */
function isProductPage(pathname: string) {
  return /^\/shop\/[^/]+/.test(pathname);
}

export function Header() {
  const { t, locale, setLocale, toggleLocale, dir } = useLanguage();
  const pathname = usePathname();
  const openCart = useCartStore((s) => s.openCart);
  const items = useCartStore((s) => s.items);
  const hydrated = useCartHydrated();
  const totalCount = hydrated
    ? items.reduce((sum, i) => sum + i.quantity, 0)
    : 0;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [scrolled, setScrolled] = useState(false);
  const reduced = usePrefersReducedMotion();
  const { scrollY } = useScroll();

  const hideMobileChrome = isProductPage(pathname);

  if (pathname !== menuPath) {
    setMenuPath(pathname);
    if (mobileOpen) setMobileOpen(false);
    if (accountOpen) setAccountOpen(false);
  }

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 16);
  });

  useLockBodyScroll(mobileOpen);

  return (
    <header
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50",
        hideMobileChrome && "max-lg:hidden",
      )}
    >
      <div
        className={cn(
          "px-[max(1rem,env(safe-area-inset-left,0px))] pe-[max(1rem,env(safe-area-inset-right,0px))]",
          "pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-4",
          "lg:px-4 lg:pt-[max(0.35rem,env(safe-area-inset-top))]",
          "transition-[padding] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        )}
      >
        <div
          className={cn(
            "iphone-tint pointer-events-auto relative mx-auto w-full max-w-[var(--site-max)] overflow-visible",
            "rounded-full lg:rounded-[1.35rem]",
            "transition-[background,box-shadow,border-radius] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
            scrolled && "iphone-tint-scrolled",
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
            dir={dir}
            className={cn(
              "relative flex items-center justify-between",
              "gap-1 px-2.5 py-1.5 sm:gap-2 sm:px-3 sm:py-1.5",
              "lg:gap-2 lg:px-3 lg:py-2",
            )}
          >
            <div className="flex min-w-0 flex-1 items-center gap-1 lg:hidden">
              <button
                type="button"
                className="pressable flex h-9 w-9 shrink-0 items-center justify-center text-bg-charcoal"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
                aria-label={mobileOpen ? t.common.close : t.common.menu}
                onClick={() => {
                  setAccountOpen(false);
                  setMobileOpen((v) => !v);
                }}
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" strokeWidth={1.75} />
                ) : (
                  <Menu className="h-4 w-4" strokeWidth={1.75} />
                )}
              </button>
              <Link
                href="/"
                className="flex min-w-0 items-center gap-2 font-display text-base text-bg-charcoal sm:text-lg"
              >
                <BrandLogo
                  href={false}
                  size={28}
                  priority
                  className="shrink-0"
                  alt=""
                />
                <span className="truncate">{t.brand}</span>
              </Link>
            </div>

            <div className="hidden min-w-0 flex-1 items-center gap-3 lg:flex lg:gap-4">
              <Link
                href="/"
                className="flex shrink-0 items-center gap-2.5 font-display text-lg text-bg-charcoal lg:text-xl"
              >
                <BrandLogo href={false} size={34} priority className="shrink-0" alt="" />
                <span>{t.brand}</span>
              </Link>
              <HeaderNav />
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={toggleLocale}
                className="pressable hidden h-9 items-center justify-center rounded-full px-3 text-xs font-medium leading-none text-limoo transition-colors hover:bg-white/35 lg:inline-flex"
                aria-label={t.common.language}
              >
                {locale === "en" ? "فا" : "EN"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setAccountOpen(false);
                  openCart();
                }}
                className="pressable relative flex h-9 w-9 items-center justify-center rounded-full text-bg-charcoal transition-colors hover:bg-white/35"
                aria-label={t.nav.cart}
                id="cart-icon"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                <AnimateCartBadge count={totalCount} />
              </button>

              <button
                type="button"
                className="pressable relative flex h-9 w-9 items-center justify-center rounded-full text-bg-charcoal transition-colors hover:bg-white/35 lg:hidden"
                aria-label={t.nav.account}
                aria-expanded={accountOpen}
                onClick={() => {
                  setMobileOpen(false);
                  setAccountOpen((v) => !v);
                }}
              >
                <User className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <Link
                href="/account"
                className="pressable relative hidden h-9 w-9 items-center justify-center rounded-full text-bg-charcoal transition-colors hover:bg-white/35 lg:flex"
                aria-label={t.nav.account}
              >
                <User className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="pointer-events-auto fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.1 : 0.22 }}
          >
            <button
              type="button"
              className="absolute inset-0 bg-bg-charcoal/40 backdrop-blur-[2px]"
              aria-label={t.common.close}
              onClick={() => setMobileOpen(false)}
            />

            <motion.nav
              id="mobile-nav"

              className={cn(
                "absolute inset-y-0 flex h-full w-full max-w-md flex-col bg-bg-cream shadow-lift",
                dir === "rtl" ? "right-0" : "left-0",
              )}
              initial={
                reduced ? { x: 0 } : { x: dir === "rtl" ? "100%" : "-100%" }
              }
              animate={{ x: 0 }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : { x: dir === "rtl" ? "100%" : "-100%" }
              }
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              aria-label="Mobile"
            >
              <div
                className={cn(
                  "flex items-center justify-between border-b border-border/40 px-4 py-3.5 pt-[max(0.75rem,env(safe-area-inset-top))]",
                  dir === "rtl" && "flex-row-reverse",
                )}
              >
                <p className="flex items-center gap-2 font-display text-xl text-bg-charcoal">
                  <BrandLogo href={false} size={30} alt="" />
                  {t.brand}
                </p>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
                  aria-label={t.common.close}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <ul className="flex-1 space-y-0.5 overflow-y-auto px-3 pt-3 pb-4">
                {MOBILE_LINKS.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  const Icon = link.Icon;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm active:bg-muted",
                          active
                            ? "bg-saffron/25 text-bg-charcoal"
                            : "text-limoo/85",
                          dir === "rtl" && "flex-row-reverse text-right",
                        )}
                        onClick={() => setMobileOpen(false)}
                      >
                        <Icon
                          className="h-4 w-4 shrink-0 opacity-80"
                          strokeWidth={1.75}
                        />
                        <span>{t.nav[link.key]}</span>
                      </Link>
                    </li>
                  );
                })}

                <li className="mx-2 my-2 border-t border-border/40" />
                <li className="px-3 pb-1 text-[0.65rem] font-medium tracking-wide text-limoo/45 uppercase">
                  {t.nav.shop}
                </li>

                {MOBILE_SHOP.map((item) => {
                  const Icon = item.Icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex min-h-10 items-center gap-3 rounded-xl px-3 text-sm text-limoo/75 active:bg-muted",
                          dir === "rtl" && "flex-row-reverse text-right",
                        )}
                        onClick={() => setMobileOpen(false)}
                      >
                        <Icon
                          className="h-4 w-4 shrink-0 opacity-70"
                          strokeWidth={1.75}
                        />
                        <span>{locale === "fa" ? item.fa : item.en}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div
                className={cn(
                  "mt-1 border-t border-border/40 px-4 pt-4 pb-[max(2rem,calc(env(safe-area-inset-bottom)+1.25rem))]",
                  dir === "rtl" && "text-right",
                )}
              >
                <p className="mb-3 px-0.5 text-[0.65rem] font-medium tracking-wide text-limoo/45 uppercase">
                  {t.common.language}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    className={cn(
                      "flex min-h-12 items-center justify-center rounded-xl text-sm font-medium transition-colors",
                      locale === "en"
                        ? "bg-saffron/25 text-bg-charcoal"
                        : "bg-muted/60 text-limoo/75 active:bg-muted",
                    )}
                    aria-pressed={locale === "en"}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("fa")}
                    className={cn(
                      "flex min-h-12 items-center justify-center rounded-xl text-sm font-medium transition-colors",
                      locale === "fa"
                        ? "bg-saffron/25 text-bg-charcoal"
                        : "bg-muted/60 text-limoo/75 active:bg-muted",
                    )}
                    aria-pressed={locale === "fa"}
                    dir="rtl"
                  >
                    فارسی
                  </button>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <Suspense fallback={null}>
        <AccountDrawer
          open={accountOpen}
          onClose={() => setAccountOpen(false)}
        />
      </Suspense>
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
      className="absolute -top-0.5 -end-0.5 touch-exempt flex h-4 min-w-4 items-center justify-center rounded-full bg-sumac px-1 text-micro font-semibold text-bg-cream tabular-nums"
    >
      {count}
    </motion.span>
  );
}
