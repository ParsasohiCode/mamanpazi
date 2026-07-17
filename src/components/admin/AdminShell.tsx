"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Mail,
  Shield,
  MessageSquareText,
  ArrowLeft,
  RotateCcw,
  LogOut,
  Languages,
} from "lucide-react";
import { notify } from "@/lib/notify";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useAdminStore } from "@/stores/adminStore";
import { useAdminAuthStore } from "@/stores/adminAuthStore";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", key: "dashboard" as const, icon: LayoutDashboard, exact: true },
  { href: "/admin/products", key: "products" as const, icon: Package },
  { href: "/admin/orders", key: "orders" as const, icon: ShoppingBag },
  { href: "/admin/customers", key: "customers" as const, icon: Users },
  { href: "/admin/messages", key: "messages" as const, icon: Mail },
  { href: "/admin/users", key: "users" as const, icon: Shield },
  { href: "/admin/comments", key: "comments" as const, icon: MessageSquareText },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const { t, locale, toggleLocale, dir } = useLanguage();
  const pathname = usePathname();
  const resetToSeed = useAdminStore((s) => s.resetToSeed);
  const user = useAdminAuthStore((s) => s.user);
  const logout = useAdminAuthStore((s) => s.logout);

  return (
    <div className="min-h-dvh bg-[linear-gradient(160deg,#efe4d1_0%,#F1E6D3_45%,#e8dcc8_100%)]">
      <div
        className={cn(
          "mx-auto flex min-h-dvh max-w-[1440px]",
          dir === "rtl" ? "flex-row-reverse" : "flex-row",
        )}
      >
        <aside
          className={cn(
            "sticky top-0 z-20 flex h-dvh w-[216px] shrink-0 flex-col bg-bg-charcoal text-bg-cream shadow-lift md:w-[248px]",
          )}
        >
          <div className="border-b border-white/10 px-5 py-5">
            <p className="font-display text-xl tracking-tight">{t.brand}</p>
            <p className="mt-1 text-[11px] tracking-[0.18em] text-saffron uppercase">
              {t.admin.shell}
            </p>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Admin">
            {NAV.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors",
                    dir === "rtl" && "flex-row-reverse",
                    active
                      ? "bg-saffron text-bg-charcoal shadow-warm"
                      : "text-bg-cream/70 hover:bg-white/8 hover:text-bg-cream",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span className="truncate">{t.admin.nav[item.key]}</span>
                </Link>
              );
            })}
          </nav>

          <div className="space-y-1.5 border-t border-white/10 p-3">
            {user ? (
              <div
                className={cn(
                  "mb-2 rounded-xl bg-white/5 px-3 py-2.5",
                  dir === "rtl" ? "text-right" : "text-left",
                )}
              >
                <p className="text-xs font-medium text-bg-cream/90">
                  {user.name[locale]}
                </p>
                <p className="mt-0.5 text-[11px] text-bg-cream/45" dir="ltr">
                  {user.email}
                </p>
              </div>
            ) : null}
            <button
              type="button"
              onClick={toggleLocale}
              className={cn(
                "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-bg-cream/70 hover:bg-white/8",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <Languages className="h-3.5 w-3.5" />
              {locale === "en" ? "فارسی" : "English"}
            </button>
            <button
              type="button"
              onClick={() => {
                logout();
                notify("auth-success", t.admin.auth.loggedOut);
              }}
              className={cn(
                "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs text-bg-cream/70 hover:bg-white/8",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <LogOut className="h-3.5 w-3.5" />
              {t.admin.auth.logout}
            </button>
            <Link
              href="/"
              className={cn(
                "flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-bg-cream/70 hover:bg-white/8",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <ArrowLeft
                className={cn("h-3.5 w-3.5", dir === "rtl" && "rotate-180")}
              />
              {t.admin.backToStore}
            </Link>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header
            className={cn(
              "sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border/30 bg-bg-cream/85 px-5 py-3 shadow-warm backdrop-blur-md md:px-8",
              dir === "rtl" && "flex-row-reverse",
            )}
          >
            <p className="truncate text-sm text-limoo/60">{t.admin.previewNote}</p>
            <Button
              variant="outline"
              size="sm"
              className="shrink-0 shadow-warm"
              onClick={() => {
                resetToSeed();
                notify("success", t.admin.resetDone);
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.admin.resetData}</span>
            </Button>
          </header>
          <div className="flex-1 px-5 py-6 md:px-8 md:py-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
