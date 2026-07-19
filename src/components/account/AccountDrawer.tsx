"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Eye,
  Heart,
  Home,
  LogOut,
  Settings,
  Star,
  Truck,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { UserProfileSidebar } from "@/components/ui/menu";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { notifyAuthOk } from "@/lib/notify";
import { DEFAULT_AVATAR, useAccountStore } from "@/stores/accountStore";
import { cn } from "@/lib/utils";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function AccountDrawer({ open, onClose }: Props) {
  const { t, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const loggedIn = useAccountStore((s) => s.loggedIn);
  const profile = useAccountStore((s) => s.profile);
  const logout = useAccountStore((s) => s.logout);

  const activeId = pathname.startsWith("/account")
    ? (searchParams.get("section") ?? "orders")
    : undefined;

  /* Drawer from the end side (opposite burger): right in LTR, left in RTL */
  const fromEnd = dir !== "rtl";
  const slideFrom = fromEnd ? "100%" : "-100%";

  useLockBodyScroll(open);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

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

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="pointer-events-auto fixed inset-0 z-[70] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.1 : 0.22 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-bg-charcoal/40 backdrop-blur-[2px]"
            aria-label={t.common.close}
            onClick={onClose}
          />

          <motion.div
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.account}
            initial={reduced ? { x: 0 } : { x: slideFrom }}
            animate={{ x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: slideFrom }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className={cn(
              "absolute inset-y-0 flex h-full w-[min(100%,20rem)] flex-col bg-bg-cream shadow-lift",
              fromEnd ? "right-0" : "left-0",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between border-b border-border/40 px-3 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <p className="font-display text-lg text-bg-charcoal">
                {t.nav.account}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-muted"
                aria-label={t.common.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
              {loggedIn ? (
                <UserProfileSidebar
                  className="max-w-none border-0 bg-transparent p-0 shadow-none"
                  user={{
                    name: profile.displayName || t.account.guestName,
                    email: profile.email,
                    avatarUrl: profile.avatarUrl || DEFAULT_AVATAR,
                  }}
                  navItems={navItems}
                  activeId={activeId}
                  dir={dir}
                  onNavigate={onClose}
                  logoutItem={{
                    label: t.account.auth.logout,
                    icon: <LogOut className="h-full w-full" />,
                    onClick: () => {
                      logout();
                      notifyAuthOk(t.account.auth.loggedOut);
                      onClose();
                    },
                  }}
                />
              ) : (
                <div
                  className={cn(
                    "flex flex-1 flex-col justify-center gap-4 px-2 py-8",
                    dir === "rtl" ? "text-right" : "text-left",
                  )}
                >
                  <p className="font-display text-xl text-bg-charcoal">
                    {t.account.auth.signInTitle}
                  </p>
                  <p className="text-sm leading-relaxed text-limoo/65">
                    {t.account.auth.subtitle}
                  </p>
                  <Link
                    href="/account"
                    onClick={onClose}
                    className="pressable mt-2 flex h-11 items-center justify-center rounded-full bg-sumac text-sm font-medium text-bg-cream"
                  >
                    {t.account.auth.signIn}
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
