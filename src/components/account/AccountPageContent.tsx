"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Eye,
  Heart,
  Home,
  LogOut,
  Settings,
  Star,
  Truck,
} from "lucide-react";
import { UserProfileSidebar } from "@/components/ui/menu";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { notifyAuthOk } from "@/lib/notify";
import { DEFAULT_AVATAR, useAccountStore } from "@/stores/accountStore";
import { AccountAuthGate } from "./AccountAuthGate";
import {
  AddressesPanel,
  OrdersPanel,
  ProductIdGrid,
  ReviewsPanel,
  SettingsPanel,
} from "./AccountPanels";

export type AccountSection =
  | "orders"
  | "reviews"
  | "addresses"
  | "viewed"
  | "favorites"
  | "settings";

const SECTIONS: AccountSection[] = [
  "orders",
  "reviews",
  "addresses",
  "viewed",
  "favorites",
  "settings",
];

function parseSection(raw: string | null): AccountSection {
  if (raw && SECTIONS.includes(raw as AccountSection)) {
    return raw as AccountSection;
  }
  return "orders";
}

export function AccountPageContent() {
  const { t, locale, dir, setLocale } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const searchParams = useSearchParams();
  const section = parseSection(searchParams.get("section"));

  const loggedIn = useAccountStore((s) => s.loggedIn);
  const profile = useAccountStore((s) => s.profile);
  const logout = useAccountStore((s) => s.logout);
  const favorites = useAccountStore((s) => s.favorites);
  const recentlyViewed = useAccountStore((s) => s.recentlyViewed);

  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-28 md:px-8 md:pt-32">
        <div className="h-10 w-48 animate-pulse rounded bg-limoo/10" />
        <div className="mt-10 grid gap-8 md:grid-cols-[16rem_1fr]">
          <div className="h-80 animate-pulse rounded-2xl bg-limoo/8" />
          <div className="h-64 animate-pulse rounded-2xl bg-limoo/8" />
        </div>
      </div>
    );
  }

  if (!loggedIn) {
    return <AccountAuthGate />;
  }

  const navItems = [
    {
      id: "orders",
      label: t.account.nav.orders,
      href: "/account?section=orders",
      icon: <Truck className="h-full w-full" />,
    },
    {
      id: "reviews",
      label: t.account.nav.reviews,
      href: "/account?section=reviews",
      icon: <Star className="h-full w-full" />,
    },
    {
      id: "addresses",
      label: t.account.nav.addresses,
      href: "/account?section=addresses",
      icon: <Home className="h-full w-full" />,
    },
    {
      id: "viewed",
      label: t.account.nav.viewed,
      href: "/account?section=viewed",
      icon: <Eye className="h-full w-full" />,
    },
    {
      id: "favorites",
      label: t.account.nav.favorites,
      href: "/account?section=favorites",
      icon: <Heart className="h-full w-full" />,
    },
    {
      id: "settings",
      label: t.account.nav.settings,
      href: "/account?section=settings",
      icon: <Settings className="h-full w-full" />,
      isSeparator: true,
    },
  ];

  const titles: Record<AccountSection, string> = {
    orders: t.account.nav.orders,
    reviews: t.account.nav.reviews,
    addresses: t.account.nav.addresses,
    viewed: t.account.nav.viewed,
    favorites: t.account.nav.favorites,
    settings: t.account.nav.settings,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-28 pt-28 sm:px-6 md:px-8 md:pb-32 md:pt-32">
      <header className={dir === "rtl" ? "text-right" : "text-left"}>
        <p className="text-xs font-medium tracking-[0.2em] text-saffron uppercase">
          {t.brand}
        </p>
        <h1 className="mt-2 font-display text-4xl text-bg-charcoal md:text-5xl">
          {t.account.title}
        </h1>
        <p className="mt-3 max-w-xl text-base text-limoo/70">
          {t.account.subtitle}
        </p>
      </header>

      <div
        className={`mt-10 grid gap-8 lg:grid-cols-[17rem_1fr] lg:items-start ${
          dir === "rtl" ? "lg:[direction:rtl]" : ""
        }`}
      >
        <div className="lg:sticky lg:top-28">
          {/* Mobile section chips */}
          <div className="mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`pressable shrink-0 rounded-full px-3.5 py-2 text-xs font-medium ${
                  section === item.id
                    ? "bg-saffron/25 text-bg-charcoal"
                    : "bg-muted text-limoo/70"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:block">
            <UserProfileSidebar
              user={{
                name: profile.displayName || t.account.guestName,
                email: profile.email,
                avatarUrl: profile.avatarUrl || DEFAULT_AVATAR,
              }}
              navItems={navItems}
              activeId={section}
              dir={dir}
              logoutItem={{
                label: t.account.auth.logout,
                icon: <LogOut className="h-full w-full" />,
                onClick: () => {
                  logout();
                  notifyAuthOk(t.account.auth.loggedOut);
                },
              }}
            />
          </div>
        </div>

        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={section}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className={dir === "rtl" ? "text-right" : "text-left"}
            >
              {section !== "settings" ? (
                <h2 className="mb-6 font-display text-2xl text-bg-charcoal md:text-3xl">
                  {titles[section]}
                </h2>
              ) : null}

              {section === "orders" ? (
                <OrdersPanel dir={dir} locale={locale} />
              ) : null}
              {section === "reviews" ? (
                <ReviewsPanel dir={dir} locale={locale} />
              ) : null}
              {section === "addresses" ? <AddressesPanel dir={dir} /> : null}
              {section === "viewed" ? (
                <ProductIdGrid
                  ids={recentlyViewed}
                  dir={dir}
                  locale={locale}
                  emptyTitle={t.account.viewed.emptyTitle}
                  emptyBody={t.account.viewed.emptyBody}
                  showFavoriteToggle
                />
              ) : null}
              {section === "favorites" ? (
                <ProductIdGrid
                  ids={favorites}
                  dir={dir}
                  locale={locale}
                  emptyTitle={t.account.favorites.emptyTitle}
                  emptyBody={t.account.favorites.emptyBody}
                  showFavoriteToggle
                />
              ) : null}
              {section === "settings" ? (
                <SettingsPanel
                  dir={dir}
                  locale={locale}
                  setLocale={setLocale}
                />
              ) : null}
            </motion.div>
          </AnimatePresence>

          {/* Mobile logout */}
          <button
            type="button"
            onClick={() => {
              logout();
              notifyAuthOk(t.account.auth.loggedOut);
            }}
            className="pressable mt-10 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-medium text-sumac hover:bg-sumac/10 lg:hidden"
          >
            <LogOut className="h-4 w-4" />
            {t.account.auth.logout}
          </button>
        </div>
      </div>
    </div>
  );
}
