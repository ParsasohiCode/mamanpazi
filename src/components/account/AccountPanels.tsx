"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { Heart, MapPin, Trash2 } from "lucide-react";
import { formatPrice, getProductById } from "@/lib/products";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { notify, notifyAlert } from "@/lib/notify";
import { getReviewsForProduct } from "@/lib/reviews";
import {
  savedAddressSchema,
} from "@/lib/checkoutSchema";
import type { SavedAddress } from "@/stores/accountStore";
import { useAccountStore } from "@/stores/accountStore";
import { useAdminStore } from "@/stores/adminStore";
import {
  type PlacedOrder,
  useCheckoutStore,
} from "@/stores/checkoutStore";
import { cn } from "@/lib/utils";
import { ProductVisual } from "@/components/shop/ProductVisual";
import { ProductPrice } from "@/components/shop/ProductPrice";
import { RatingStars } from "@/components/shop/RatingStars";
import { OrderDetailsModal } from "./OrderDetailsModal";

export function OrdersPanel({
  dir,
  locale,
}: {
  dir: "ltr" | "rtl";
  locale: "en" | "fa";
}) {
  const { t } = useLanguage();
  const orders = useCheckoutStore((s) => s.orders);
  const [detail, setDetail] = useState<PlacedOrder | null>(null);

  if (orders.length === 0) {
    return (
      <EmptyBlock
        dir={dir}
        title={t.account.emptyOrdersTitle}
        body={t.account.emptyOrdersBody}
        ctaHref="/shop"
        cta={t.cart.browseShop}
      />
    );
  }

  return (
    <>
      <ul className="space-y-4">
        {orders.map((order) => (
          <li
            key={order.id}
            className="rounded-xl border border-border/40 bg-[color-mix(in_srgb,var(--bg-cream)_92%,white)] p-3.5 sm:rounded-2xl sm:p-4 md:p-5"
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
                  image={item.image}
                  className="h-12 w-12 shrink-0 rounded-lg sm:h-14 sm:w-14 sm:rounded-xl"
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
            {order.shippingInfo ? (
              <p
                className={cn(
                  "mt-2 text-xs text-limoo/50",
                  dir === "rtl" && "text-right",
                )}
              >
                <MapPin className="me-1 inline h-3 w-3" />
                {order.shippingInfo.city}, {order.shippingInfo.province}
              </p>
            ) : null}
            <button
              type="button"
              onClick={() => setDetail(order)}
              className="pressable mt-3 h-10 w-full rounded-full border border-saffron/35 text-sm font-medium text-bg-charcoal hover:bg-saffron/10"
            >
              {t.account.seeOrderDetails}
            </button>
          </li>
        ))}
      </ul>
      <OrderDetailsModal order={detail} onClose={() => setDetail(null)} />
    </>
  );
}

export function ReviewsPanel({ dir, locale }: { dir: "ltr" | "rtl"; locale: "en" | "fa" }) {
  const { t } = useLanguage();
  const profile = useAccountStore((s) => s.profile);
  const products = useAdminStore((s) => s.products);

  const list = useMemo(() => {
    const name = profile.displayName.trim().toLowerCase();
    if (!name) return [];
    return products.flatMap((p) =>
      getReviewsForProduct(p.id)
        .filter((r) => r.id.startsWith("rev-local-"))
        .filter((r) => {
          const en = r.author.en.trim().toLowerCase();
          const fa = r.author.fa.trim().toLowerCase();
          return en === name || fa === name;
        })
        .map((r) => ({ review: r, product: p })),
    );
  }, [products, profile.displayName]);

  if (list.length === 0) {
    return (
      <EmptyBlock
        dir={dir}
        title={t.account.reviews.emptyTitle}
        body={t.account.reviews.emptyBody}
        ctaHref="/shop"
        cta={t.account.reviews.cta}
      />
    );
  }

  return (
    <ul className="space-y-4">
      {list.map(({ review, product }) => (
        <li
          key={review.id}
          className="rounded-2xl border border-border/40 bg-peach/30 p-4"
        >
          <div
            className={cn(
              "flex flex-wrap items-center justify-between gap-2",
              dir === "rtl" && "flex-row-reverse",
            )}
          >
            <Link
              href={`/shop/${product.slug}`}
              className="font-medium text-bg-charcoal hover:text-saffron"
            >
              {product.name[locale]}
            </Link>
            <RatingStars value={review.rating} showCount={false} />
          </div>
          <p className="mt-2 text-sm leading-relaxed text-limoo/75">
            {review.body[locale]}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function AddressesPanel({ dir }: { dir: "ltr" | "rtl" }) {
  const { t, locale } = useLanguage();
  const addresses = useAccountStore((s) => s.addresses);
  const addAddress = useAccountStore((s) => s.addAddress);
  const removeAddress = useAccountStore((s) => s.removeAddress);
  const setDefaultAddress = useAccountStore((s) => s.setDefaultAddress);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    label: "",
    line1: "",
    city: "",
    province: "",
    postal: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof typeof form, string>>
  >({});

  function errMsg(key?: string) {
    if (!key) return undefined;
    const map = t.account.addresses.errors;
    return map[key as keyof typeof map] ?? t.account.addresses.incomplete;
  }

  function onAdd(e: FormEvent) {
    e.preventDefault();
    const parsed = savedAddressSchema.safeParse(form);
    if (!parsed.success) {
      const next: Partial<Record<keyof typeof form, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (
          typeof field === "string" &&
          field in form &&
          !next[field as keyof typeof form]
        ) {
          next[field as keyof typeof form] = errMsg(issue.message);
        }
      }
      setErrors(next);
      notifyAlert(t.account.addresses.incomplete);
      return;
    }

    const data = parsed.data;
    addAddress({
      label: data.label,
      line1: data.line1,
      city: data.city,
      province: data.province.trim().toUpperCase().length === 2
        ? data.province.trim().toUpperCase()
        : data.province.trim(),
      postal: data.postal.replace(/\s+/g, "").toUpperCase().replace(
        /^([A-Z]\d[A-Z])(\d[A-Z]\d)$/,
        "$1 $2",
      ),
      isDefault: addresses.length === 0,
    });
    setForm({ label: "", line1: "", city: "", province: "", postal: "" });
    setErrors({});
    setOpen(false);
    notify("success", t.account.addresses.saved);
  }

  const fields = [
    {
      key: "label" as const,
      label: t.account.addresses.label,
      placeholder: t.account.addresses.placeholders.label,
      maxLength: 40,
      dirHint: dir,
    },
    {
      key: "line1" as const,
      label: t.account.addresses.line1,
      placeholder: t.account.addresses.placeholders.line1,
      maxLength: 100,
      dirHint: dir,
    },
    {
      key: "city" as const,
      label: t.account.fields.city,
      placeholder: t.account.addresses.placeholders.city,
      maxLength: 50,
      dirHint: dir,
    },
    {
      key: "province" as const,
      label: t.account.addresses.province,
      placeholder: t.account.addresses.placeholders.province,
      maxLength: 40,
      dirHint: "ltr" as const,
    },
    {
      key: "postal" as const,
      label: t.account.addresses.postal,
      placeholder: t.account.addresses.placeholders.postal,
      maxLength: 7,
      dirHint: "ltr" as const,
    },
  ];

  return (
    <div className="space-y-4">
      {addresses.length === 0 ? (
        <p className={cn("text-sm text-limoo/65", dir === "rtl" && "text-right")}>
          {t.account.addresses.empty}
        </p>
      ) : (
        <ul className="space-y-3">
          {addresses.map((a) => (
            <AddressCard
              key={a.id}
              address={a}
              dir={dir}
              onDefault={() => {
                setDefaultAddress(a.id);
                notify("success", t.account.addresses.defaultSet);
              }}
              onRemove={() => {
                removeAddress(a.id);
                notify("cart-remove", t.account.addresses.removed);
              }}
            />
          ))}
        </ul>
      )}

      {open ? (
        <form
          onSubmit={onAdd}
          className="space-y-3 rounded-2xl border border-saffron/25 bg-bg-cream/80 p-4"
          noValidate
        >
          {fields.map(({ key, label, placeholder, maxLength, dirHint }) => (
            <label key={key} className="block">
              <span className="mb-1.5 block text-xs font-medium text-limoo/65">
                {label}
              </span>
              <input
                value={form[key]}
                maxLength={maxLength}
                placeholder={placeholder}
                aria-invalid={Boolean(errors[key])}
                onChange={(e) => {
                  setForm((f) => ({ ...f, [key]: e.target.value }));
                  if (errors[key]) {
                    setErrors((prev) => {
                      const next = { ...prev };
                      delete next[key];
                      return next;
                    });
                  }
                }}
                dir={dirHint}
                className={cn(
                  "h-11 w-full rounded-xl border bg-bg-cream px-3.5 text-sm outline-none focus:ring-2",
                  errors[key]
                    ? "border-sumac focus:ring-sumac/30"
                    : "border-border/50 focus:ring-saffron",
                )}
              />
              {errors[key] ? (
                <p className="mt-1 text-xs text-sumac" role="alert">
                  {errors[key]}
                </p>
              ) : null}
            </label>
          ))}
          <div className={cn("flex gap-2", dir === "rtl" && "flex-row-reverse")}>
            <button
              type="submit"
              className="pressable h-10 flex-1 rounded-full bg-sumac text-sm text-bg-cream"
            >
              {t.account.addresses.save}
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                setErrors({});
              }}
              className="pressable h-10 rounded-full px-4 text-sm text-limoo/70 hover:bg-muted"
            >
              {t.common.close}
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="pressable h-11 w-full rounded-full border border-saffron/30 text-sm font-medium text-bg-charcoal hover:bg-saffron/10"
        >
          {t.account.addresses.add}
        </button>
      )}
      <p className="text-xs text-limoo/50">
        {locale === "fa"
          ? "آدرس‌ها فقط در این مرورگر ذخیره می‌شوند."
          : "Addresses are stored only in this browser."}
      </p>
    </div>
  );
}

function AddressCard({
  address,
  dir,
  onDefault,
  onRemove,
}: {
  address: SavedAddress;
  dir: "ltr" | "rtl";
  onDefault: () => void;
  onRemove: () => void;
}) {
  const { t } = useLanguage();
  return (
    <li
      className={cn(
        "rounded-2xl border border-border/40 p-4",
        address.isDefault && "border-saffron/40 bg-saffron/8",
      )}
    >
      <div
        className={cn(
          "flex items-start justify-between gap-3",
          dir === "rtl" && "flex-row-reverse",
        )}
      >
        <div className={dir === "rtl" ? "text-right" : "text-left"}>
          <p className="font-medium text-bg-charcoal">
            {address.label}
            {address.isDefault ? (
              <span className="ms-2 text-xs font-normal text-saffron">
                {t.account.addresses.default}
              </span>
            ) : null}
          </p>
          <p className="mt-1 text-sm text-limoo/70" dir="ltr">
            {address.line1}
          </p>
          <p className="text-sm text-limoo/60" dir="ltr">
            {address.city}
            {address.province ? `, ${address.province}` : ""}{" "}
            {address.postal}
          </p>
        </div>
        <button
          type="button"
          onClick={onRemove}
          className="pressable rounded-lg p-2 text-sumac/80 hover:bg-sumac/10"
          aria-label={t.account.addresses.remove}
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      {!address.isDefault ? (
        <button
          type="button"
          onClick={onDefault}
          className="mt-3 text-xs font-medium text-saffron hover:underline"
        >
          {t.account.addresses.makeDefault}
        </button>
      ) : null}
    </li>
  );
}

export function ProductIdGrid({
  ids,
  dir,
  locale,
  emptyTitle,
  emptyBody,
  showFavoriteToggle,
}: {
  ids: string[];
  dir: "ltr" | "rtl";
  locale: "en" | "fa";
  emptyTitle: string;
  emptyBody: string;
  showFavoriteToggle?: boolean;
}) {
  const { t } = useLanguage();
  const catalog = useAdminStore((s) => s.products);
  const toggleFavorite = useAccountStore((s) => s.toggleFavorite);
  const favorites = useAccountStore((s) => s.favorites);

  const products = ids
    .map((id) => catalog.find((p) => p.id === id) ?? getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (products.length === 0) {
    return (
      <EmptyBlock
        dir={dir}
        title={emptyTitle}
        body={emptyBody}
        ctaHref="/shop"
        cta={t.cart.browseShop}
      />
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
      {products.map((product) => {
        const fav = favorites.includes(product.id);
        return (
          <li
            key={product.id}
            dir="ltr"
            className="group relative flex min-w-0 gap-2.5 rounded-xl border border-border/40 p-2.5 sm:gap-3 sm:rounded-2xl sm:p-3"
          >
            <Link href={`/shop/${product.slug}`} className="shrink-0">
              <ProductVisual
                accent={product.accent}
                category={product.category}
                slug={product.slug}
                image={product.image}
                className="h-14 w-14 rounded-lg sm:h-20 sm:w-20 sm:rounded-xl"
              />
            </Link>
            <div className="min-w-0 flex-1 pr-9 text-left sm:pr-10">
              <Link
                href={`/shop/${product.slug}`}
                className="line-clamp-2 text-sm font-medium leading-snug text-bg-charcoal hover:text-saffron sm:text-base"
              >
                {product.name[locale]}
              </Link>
              <ProductPrice
                price={product.price}
                compareAtPrice={product.compareAtPrice}
                locale={locale}
                size="sm"
                className="mt-1"
              />
              {product.rating ? (
                <RatingStars
                  value={product.rating.average}
                  count={product.rating.count}
                  size="sm"
                  className="mt-1 hidden sm:flex"
                />
              ) : null}
            </div>
            {showFavoriteToggle ? (
              <button
                type="button"
                onClick={() => {
                  toggleFavorite(product.id);
                  notify(
                    fav ? "cart-remove" : "success",
                    fav ? t.account.favorites.removed : t.account.favorites.added,
                  );
                }}
                className="pressable absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-bg-cream/95 shadow-sm sm:h-9 sm:w-9"
                aria-label={t.account.favorites.toggle}
              >
                <Heart
                  className={cn(
                    "h-3.5 w-3.5 sm:h-4 sm:w-4",
                    fav ? "fill-sumac text-sumac" : "text-limoo/40",
                  )}
                />
              </button>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

export function SettingsPanel({
  dir,
  locale,
  setLocale,
}: {
  dir: "ltr" | "rtl";
  locale: "en" | "fa";
  setLocale: (l: "en" | "fa") => void;
}) {
  const { t } = useLanguage();
  const profile = useAccountStore((s) => s.profile);
  const updateProfile = useAccountStore((s) => s.updateProfile);
  const [draft, setDraft] = useState(profile);

  useEffect(() => {
    setDraft(profile);
  }, [profile]);

  function saveProfile(e: FormEvent) {
    e.preventDefault();
    updateProfile(draft);
    notify("success", t.account.saved);
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      <form onSubmit={saveProfile} className="mx-auto max-w-lg space-y-3.5 sm:space-y-4">
        <h2 className="font-display text-xl text-bg-charcoal sm:text-2xl">
          {t.account.nav.profile}
        </h2>
        {(
          [
            ["displayName", t.account.fields.displayName, dir],
            ["email", t.account.fields.email, "ltr"],
            ["phone", t.account.fields.phone, "ltr"],
            ["city", t.account.fields.city, dir],
          ] as const
        ).map(([key, label, inputDir]) => (
          <label key={key} className="block">
            <span className="mb-1.5 block text-xs font-medium text-limoo/65">
              {label}
            </span>
            <input
              type={key === "email" ? "email" : "text"}
              value={draft[key]}
              dir={inputDir}
              onChange={(e) =>
                setDraft((d) => ({ ...d, [key]: e.target.value }))
              }
              className="h-11 w-full rounded-xl border border-border/70 bg-bg-cream px-3.5 text-base outline-none focus:ring-2 focus:ring-saffron sm:text-sm"
            />
          </label>
        ))}
        <button
          type="submit"
          className="pressable mt-2 h-11 w-full rounded-full bg-sumac text-sm font-medium text-bg-cream"
        >
          {t.account.save}
        </button>
      </form>

      <div className="mx-auto max-w-lg space-y-3.5 sm:space-y-4">
        <h2 className="font-display text-xl text-bg-charcoal sm:text-2xl">
          {t.account.nav.preferences}
        </h2>
        <div
          className={cn(
            "flex items-center justify-between gap-3 rounded-2xl border border-border/40 px-3.5 py-3.5 sm:gap-4 sm:px-4 sm:py-4",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <div className={cn("min-w-0", dir === "rtl" ? "text-right" : "text-left")}>
            <p className="text-sm font-medium text-bg-charcoal sm:text-base">
              {t.account.language}
            </p>
            <p className="mt-1 text-xs leading-snug text-limoo/60 sm:text-sm">
              {t.account.languageHint}
            </p>
          </div>
          <div
            className={cn(
              "flex shrink-0 rounded-full bg-muted p-1",
              dir === "rtl" && "flex-row-reverse",
            )}
          >
            {(["en", "fa"] as const).map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setLocale(loc)}
                className={cn(
                  "pressable inline-flex h-8 min-w-[2.5rem] items-center justify-center rounded-full px-3 text-xs font-medium leading-none",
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
            "flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-border/40 px-3.5 py-3.5 sm:gap-4 sm:px-4 sm:py-4",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <span className={cn("min-w-0", dir === "rtl" ? "text-right" : "text-left")}>
            <span className="block text-sm font-medium text-bg-charcoal sm:text-base">
              {t.account.newsletter}
            </span>
            <span className="mt-1 block text-xs leading-snug text-limoo/60 sm:text-sm">
              {t.account.newsletterHint}
            </span>
          </span>
          <input
            type="checkbox"
            className="h-5 w-5 shrink-0 accent-saffron"
            checked={profile.newsletter}
            onChange={(e) => {
              updateProfile({ newsletter: e.target.checked });
              notify("success", t.account.saved);
            }}
          />
        </label>
      </div>
    </div>
  );
}

function EmptyBlock({
  dir,
  title,
  body,
  ctaHref,
  cta,
}: {
  dir: "ltr" | "rtl";
  title: string;
  body: string;
  ctaHref: string;
  cta: string;
}) {
  return (
    <div className={cn("py-6 sm:py-8", dir === "rtl" ? "text-right" : "text-left")}>
      <p className="font-display text-xl text-bg-charcoal sm:text-2xl">{title}</p>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-limoo/65">{body}</p>
      <Link
        href={ctaHref}
        className="pressable mt-5 inline-flex h-11 items-center rounded-full bg-bg-charcoal px-5 text-sm text-bg-cream sm:mt-6"
      >
        {cta}
      </Link>
    </div>
  );
}
