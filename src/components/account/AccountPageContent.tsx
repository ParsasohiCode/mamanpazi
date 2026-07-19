"use client";

import Link from "next/link";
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
import { usePersistHydrated } from "@/hooks/usePersistHydrated";
import { cn } from "@/lib/utils";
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

  const hydrated = usePersistHydrated([useAccountStore.persist]);

  if (!hydrated) {
    return (
      <div className="mf-page">
        <div className="h-8 w-40 animate-pulse rounded bg-limoo/10 sm:h-10 sm:w-48" />
        <div className="mt-6 grid gap-6 lg:mt-10 lg:grid-cols-[16rem_1fr] lg:gap-8">
          <div className="h-24 animate-pulse rounded-2xl bg-limoo/8 lg:h-80" />
          <div className="h-48 animate-pulse rounded-2xl bg-limoo/8 lg:h-64" />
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
      Icon: Truck,
    },
    {
      id: "reviews",
      label: t.account.nav.reviews,
      href: "/account?section=reviews",
      icon: <Star className="h-full w-full" />,
      Icon: Star,
    },
    {
      id: "addresses",
      label: t.account.nav.addresses,
      href: "/account?section=addresses",
      icon: <Home className="h-full w-full" />,
      Icon: Home,
    },
    {
      id: "viewed",
      label: t.account.nav.viewed,
      href: "/account?section=viewed",
      icon: <Eye className="h-full w-full" />,
      Icon: Eye,
    },
    {
      id: "favorites",
      label: t.account.nav.favorites,
      href: "/account?section=favorites",
      icon: <Heart className="h-full w-full" />,
      Icon: Heart,
    },
    {
      id: "settings",
      label: t.account.nav.settings,
      href: "/account?section=settings",
      icon: <Settings className="h-full w-full" />,
      Icon: Settings,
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

  const sidebarNav = navItems.map(({ Icon: _Icon, ...rest }) => rest);

  return (
    <div className="relative min-h-[70svh] overflow-x-clip">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(165deg, color-mix(in srgb, var(--peach) 38%, white) 0%, var(--bg-cream) 42%, color-mix(in srgb, var(--apricot) 10%, var(--bg-cream)) 100%)",
        }}
        aria-hidden
      />
      <div className="relative mf-page overflow-x-clip">
      <header className={dir === "rtl" ? "text-right" : "text-left"}>
        <p className="text-[0.65rem] font-medium tracking-[0.18em] text-saffron uppercase sm:text-xs sm:tracking-[0.2em]">
          {t.brand}
        </p>
        <h1 className="mt-1.5 font-display text-[1.75rem] leading-tight text-bg-charcoal sm:mt-2 sm:text-4xl md:text-5xl">
          {t.account.title}
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-limoo/70 sm:mt-3 sm:text-base">
          {t.account.subtitle}
        </p>
      </header>

      {/* Mobile identity strip */}
      <div
        className={cn(
          "mt-5 flex items-center gap-3 rounded-2xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_45%,white),color-mix(in_srgb,var(--bg-cream)_92%,white))] p-3 shadow-[0_8px_24px_-12px_color-mix(in_srgb,var(--limoo)_14%,transparent)] sm:mt-6 lg:hidden",
          dir === "rtl" && "flex-row-reverse",
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.avatarUrl || DEFAULT_AVATAR}
          alt=""
          className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-saffron/30"
        />
        <div
          className={cn(
            "min-w-0 flex-1",
            dir === "rtl" ? "text-right" : "text-left",
          )}
        >
          <p className="truncate font-display text-base leading-tight text-bg-charcoal">
            {profile.displayName || t.account.guestName}
          </p>
          <p className="mt-0.5 truncate text-xs text-limoo/55" dir="ltr">
            {profile.email}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "mt-5 grid gap-5 sm:mt-8 sm:gap-6 lg:mt-10 lg:grid-cols-[17rem_1fr] lg:items-start lg:gap-8",
          dir === "rtl" && "lg:[direction:rtl]",
        )}
      >
        <div className="min-w-0 lg:sticky lg:top-28">
          {/* Mobile section chips — icon + label, scrollable */}
          <div
            className={cn(
              "-mx-1 flex gap-1.5 overflow-x-auto overscroll-x-contain px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden",
              dir === "rtl" && "flex-row-reverse",
            )}
            role="tablist"
          >
            {navItems.map((item) => {
              const active = section === item.id;
              const Icon = item.Icon;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  role="tab"
                  aria-selected={active}
                  className={cn(
                    "pressable inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium leading-none",
                    active
                      ? "bg-saffron/25 text-bg-charcoal"
                      : "bg-muted text-limoo/70",
                    dir === "rtl" && "flex-row-reverse",
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 opacity-80" strokeWidth={1.75} />
                  <span className="whitespace-nowrap">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:block">
            <UserProfileSidebar
              user={{
                name: profile.displayName || t.account.guestName,
                email: profile.email,
                avatarUrl: profile.avatarUrl || DEFAULT_AVATAR,
              }}
              navItems={sidebarNav}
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

        <div className="min-w-0">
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
                <h2 className="mb-4 font-display text-xl text-bg-charcoal sm:mb-6 sm:text-2xl md:text-3xl">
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

          {section === "settings" ? (
            <button
              type="button"
              onClick={() => {
                logout();
                notifyAuthOk(t.account.auth.loggedOut);
              }}
              className="pressable mt-8 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl text-sm font-medium text-sumac hover:bg-sumac/10 sm:mt-10 lg:hidden"
            >
              <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              {t.account.auth.logout}
            </button>
          ) : null}
        </div>
      </div>
      </div>
    </div>
  );
}
