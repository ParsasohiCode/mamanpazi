"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { notify } from "@/lib/notify";
import { formatPrice } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useAccountStore } from "@/stores/accountStore";
import { useCheckoutStore } from "@/stores/checkoutStore";
import { cn } from "@/lib/utils";
import { ProductVisual } from "@/components/shop/ProductVisual";

type TabId = "orders" | "profile" | "preferences";

export function AccountPageContent() {
  const { t, locale, dir, setLocale } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const [tab, setTab] = useState<TabId>("orders");
  const [hydrated, setHydrated] = useState(false);

  const orders = useCheckoutStore((s) => s.orders);
  const profile = useAccountStore((s) => s.profile);
  const updateProfile = useAccountStore((s) => s.updateProfile);

  const [draft, setDraft] = useState(profile);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) setDraft(profile);
  }, [hydrated, profile]);

  const tabs: { id: TabId; label: string }[] = [
    { id: "orders", label: t.account.tabs.orders },
    { id: "profile", label: t.account.tabs.profile },
    { id: "preferences", label: t.account.tabs.preferences },
  ];

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    updateProfile(draft);
    notify("success", t.account.saved);
  }

  return (
    <div className="mx-auto max-w-4xl px-6 pb-28 pt-28 md:px-8 md:pt-32">
      <header className={dir === "rtl" ? "text-right" : "text-left"}>
        <p className="text-xs font-medium tracking-[0.2em] text-saffron uppercase">
          {t.brand}
        </p>
        <h1 className="mt-2 font-display text-4xl text-bg-charcoal md:text-5xl">
          {t.account.title}
        </h1>
        <p className="mt-3 max-w-xl text-limoo/70">{t.account.subtitle}</p>
      </header>

      <div
        className={cn(
          "relative mt-10 flex gap-1 border-b border-border/40",
          dir === "rtl" && "flex-row-reverse",
        )}
        role="tablist"
        aria-label={t.account.title}
      >
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cn(
                "pressable relative px-4 py-3 text-sm transition-colors",
                active ? "text-bg-charcoal" : "text-limoo/55 hover:text-limoo",
              )}
            >
              {item.label}
              {active ? (
                <motion.span
                  layoutId="account-tab"
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-saffron"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              ) : null}
            </button>
          );
        })}
      </div>

      <div className="mt-8 min-h-[320px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            role="tabpanel"
            initial={
              reduced ? false : { opacity: 0, y: dir === "rtl" ? -10 : 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: dir === "rtl" ? 10 : -10 }
            }
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {tab === "orders" ? (
              <OrdersPanel
                orders={hydrated ? orders : []}
                locale={locale}
                dir={dir}
              />
            ) : null}

            {tab === "profile" ? (
              <form
                onSubmit={saveProfile}
                className="mx-auto max-w-lg space-y-4"
              >
                <Field
                  label={t.account.fields.displayName}
                  value={draft.displayName}
                  onChange={(v) => setDraft((d) => ({ ...d, displayName: v }))}
                  dir={dir}
                />
                <Field
                  label={t.account.fields.email}
                  value={draft.email}
                  onChange={(v) => setDraft((d) => ({ ...d, email: v }))}
                  inputDir="ltr"
                  dir={dir}
                  type="email"
                />
                <Field
                  label={t.account.fields.phone}
                  value={draft.phone}
                  onChange={(v) => setDraft((d) => ({ ...d, phone: v }))}
                  inputDir="ltr"
                  dir={dir}
                />
                <Field
                  label={t.account.fields.city}
                  value={draft.city}
                  onChange={(v) => setDraft((d) => ({ ...d, city: v }))}
                  dir={dir}
                />
                <button
                  type="submit"
                  className="mt-2 h-11 w-full rounded-full bg-sumac text-sm font-medium text-bg-cream"
                >
                  {t.account.save}
                </button>
              </form>
            ) : null}

            {tab === "preferences" ? (
              <div className="mx-auto max-w-lg space-y-6">
                <div
                  className={cn(
                    "flex items-center justify-between gap-4 rounded-2xl border border-border/40 px-4 py-4",
                    dir === "rtl" && "flex-row-reverse",
                  )}
                >
                  <div className={dir === "rtl" ? "text-right" : "text-left"}>
                    <p className="font-medium text-bg-charcoal">
                      {t.account.language}
                    </p>
                    <p className="mt-1 text-sm text-limoo/60">
                      {t.account.languageHint}
                    </p>
                  </div>
                  <div
                    className={cn(
                      "flex rounded-full bg-muted p-1",
                      dir === "rtl" && "flex-row-reverse",
                    )}
                  >
                    {(["en", "fa"] as const).map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setLocale(loc)}
                        className={cn(
                          "rounded-full px-3.5 py-1.5 text-xs font-medium",
                          locale === loc
                            ? "bg-bg-charcoal text-bg-cream"
                            : "text-limoo/70",
                        )}
                      >
                        {loc === "en" ? "EN" : "فا"}
                      </button>
                    ))}
                  </div>
                </div>

                <label
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-border/40 px-4 py-4",
                    dir === "rtl" && "flex-row-reverse",
                  )}
                >
                  <span className={dir === "rtl" ? "text-right" : "text-left"}>
                    <span className="block font-medium text-bg-charcoal">
                      {t.account.newsletter}
                    </span>
                    <span className="mt-1 block text-sm text-limoo/60">
                      {t.account.newsletterHint}
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-saffron"
                    checked={profile.newsletter}
                    onChange={(e) => {
                      updateProfile({ newsletter: e.target.checked });
                      notify("success", t.account.saved);
                    }}
                  />
                </label>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function OrdersPanel({
  orders,
  locale,
  dir,
}: {
  orders: ReturnType<typeof useCheckoutStore.getState>["orders"];
  locale: "en" | "fa";
  dir: "ltr" | "rtl";
}) {
  const { t } = useLanguage();

  if (orders.length === 0) {
    return (
      <div className={`py-12 ${dir === "rtl" ? "text-right" : "text-left"}`}>
        <p className="font-display text-2xl text-bg-charcoal">
          {t.account.emptyOrdersTitle}
        </p>
        <p className="mt-2 max-w-md text-sm text-limoo/65">
          {t.account.emptyOrdersBody}
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-bg-charcoal px-5 text-sm text-bg-cream"
        >
          {t.cart.browseShop}
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {orders.map((order) => (
        <li
          key={order.id}
          className="rounded-2xl border border-border/40 bg-bg-cream p-4 md:p-5"
        >
          <div
            className={cn(
              "flex flex-wrap items-baseline justify-between gap-2",
              dir === "rtl" && "flex-row-reverse",
            )}
          >
            <p className="font-medium tabular-nums text-bg-charcoal">
              {order.id}
            </p>
            <p className="text-sm tabular-nums text-limoo/55">
              {new Date(order.createdAt).toLocaleDateString(
                locale === "fa" ? "fa-IR" : "en-CA",
              )}
            </p>
          </div>
          <div
            className={cn(
              "mt-3 flex gap-2 overflow-x-auto pb-1",
              dir === "rtl" && "flex-row-reverse",
            )}
          >
            {order.items.slice(0, 4).map((item) => (
              <ProductVisual
                key={item.id}
                accent={item.accent ?? "#E2A227"}
                category={item.category ?? ""}
                slug={item.slug}
                className="h-14 w-14 shrink-0 rounded-xl"
              />
            ))}
          </div>
          <div
            className={cn(
              "mt-3 flex justify-between text-sm",
              dir === "rtl" && "flex-row-reverse",
            )}
          >
            <span className="text-limoo/60">
              {order.items.reduce((n, i) => n + i.quantity, 0)}{" "}
              {t.account.items}
            </span>
            <span className="font-medium tabular-nums text-bg-charcoal">
              {formatPrice(order.total, locale)}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Field({
  label,
  value,
  onChange,
  dir,
  inputDir,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  dir: "ltr" | "rtl";
  inputDir?: "ltr" | "rtl";
  type?: string;
}) {
  return (
    <label className="block">
      <span
        className={cn(
          "mb-1.5 block text-xs font-medium tracking-wide text-limoo/65",
          dir === "rtl" && "text-right",
        )}
      >
        {label}
      </span>
      <input
        type={type}
        value={value}
        dir={inputDir ?? dir}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-border/70 bg-bg-cream px-3.5 text-sm outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/25"
      />
    </label>
  );
}
