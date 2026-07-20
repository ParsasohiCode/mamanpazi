"use client";

import { useMemo, useRef, useState } from "react";
import { notify, notifyAlert } from "@/lib/notify";
import {
  Ban,
  CheckCircle2,
  ImagePlus,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import {
  cheapestVariantPrice,
  formatVariantLabel,
  normalizeVariant,
  parsePositiveDecimal,
  sanitizePositiveDecimal,
} from "@/lib/adminProductForm";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatPrice } from "@/lib/products";
import {
  applyProductImageSlots,
  fileToProductDataUrl,
  productImageSlots,
} from "@/lib/productImages";
import { useAdminStore } from "@/stores/adminStore";
import type { AdminProduct } from "@/types/admin";
import type { ProductVariant, WeightUnit } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AdminDialog,
  AdminDialogContent,
  AdminDialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { AdminPageHeader } from "@/components/admin/AdminCard";
import { CategorySelect } from "@/components/admin/CategorySelect";
import { cn } from "@/lib/utils";

const MAX_PHOTOS = 4;

function emptyVariant(): ProductVariant {
  return {
    id: `size-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    label: "100g",
    weight: 100,
    unit: "g",
    price: 0,
    inStock: true,
  };
}

const emptyProduct = (): AdminProduct => {
  const variant = emptyVariant();
  return {
    id: `new-${Date.now()}`,
    slug: "",
    category: "dishes",
    name: { en: "", fa: "" },
    price: 0,
    currency: "CAD",
    image: "/images/products/placeholder.svg",
    images: undefined,
    accent: "#E2A227",
    short: { en: "", fa: "" },
    description: { en: "", fa: "" },
    variants: [variant],
    featured: false,
    inStock: true,
  };
};

export default function AdminProductsPage() {
  const { t, locale, dir } = useLanguage();
  const products = useAdminStore((s) => s.products);
  const upsertProduct = useAdminStore((s) => s.upsertProduct);
  const deleteProduct = useAdminStore((s) => s.deleteProduct);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<AdminProduct | null>(null);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.en.toLowerCase().includes(q) ||
        p.name.fa.includes(q) ||
        p.category.includes(q),
    );
  }, [products, query]);

  function save() {
    if (!editing) return;
    if (!editing.name.en.trim() || !editing.slug.trim()) {
      notifyAlert(t.admin.products.validation);
      return;
    }
    const variants = editing.variants
      .map(normalizeVariant)
      .filter((v) => v.weight && v.weight > 0);
    if (variants.length === 0) {
      notifyAlert(t.admin.products.fields.needSize);
      return;
    }
    upsertProduct({
      ...editing,
      slug: editing.slug.trim(),
      category: editing.category.trim() || "dishes",
      variants,
      price: cheapestVariantPrice(variants),
      inStock: variants.some((v) => v.inStock),
    });
    notify("success", t.admin.products.saved);
    setOpen(false);
    setEditing(null);
  }

  return (
    <div>
      <AdminPageHeader
        title={t.admin.products.title}
        subtitle={t.admin.products.subtitle}
        dir={dir}
        actions={
          <>
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.admin.search}
              className="w-48 shadow-warm"
            />
            <AdminDialog open={open} onOpenChange={setOpen}>
              <AdminDialogTrigger asChild>
                <Button
                  variant="accent"
                  className="shadow-warm"
                  onClick={() => {
                    setEditing(emptyProduct());
                    setOpen(true);
                  }}
                >
                  <Plus className="h-4 w-4" />
                  {t.admin.products.add}
                </Button>
              </AdminDialogTrigger>
              {editing ? (
                <AdminDialogContent
                  title={
                    products.some((p) => p.id === editing.id)
                      ? t.admin.products.edit
                      : t.admin.products.add
                  }
                >
                  <ProductForm product={editing} onChange={setEditing} />
                  <div
                    className={cn(
                      "mt-5 flex gap-2",
                      dir === "rtl" && "flex-row-reverse",
                    )}
                  >
                    <Button variant="outline" onClick={() => setOpen(false)}>
                      {t.common.close}
                    </Button>
                    <Button variant="accent" onClick={save}>
                      {t.admin.save}
                    </Button>
                  </div>
                </AdminDialogContent>
              ) : null}
            </AdminDialog>
          </>
        }
      />

      <div className="mt-1">
        <Table>
          <THead>
            <tr>
              <TH>{t.admin.products.cols.name}</TH>
              <TH>{t.admin.products.cols.category}</TH>
              <TH>{t.admin.products.cols.price}</TH>
              <TH>{t.admin.products.cols.stock}</TH>
              <TH />
            </tr>
          </THead>
          <TBody>
            {filtered.map((p) => (
              <TR key={p.id}>
                <TD>
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-peach/40">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          p.image?.endsWith("placeholder.svg")
                            ? "/images/products/placeholder.svg"
                            : p.image
                        }
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-bg-charcoal">
                        {p.name[locale]}
                      </p>
                      <p className="text-xs tabular-nums text-limoo/45">
                        {p.slug}
                      </p>
                    </div>
                  </div>
                </TD>
                <TD>{p.category}</TD>
                <TD className="tabular-nums">
                  {formatPrice(p.price, locale)}
                </TD>
                <TD>
                  <button
                    type="button"
                    onClick={() => {
                      const next = !p.inStock;
                      upsertProduct({
                        ...p,
                        inStock: next,
                        variants: p.variants.map((v) => ({
                          ...v,
                          inStock: next,
                        })),
                      });
                      notify(
                        "success",
                        next
                          ? t.admin.products.madeAvailable
                          : t.admin.products.madeUnavailable,
                      );
                    }}
                    className="pressable inline-flex items-center gap-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                    aria-label={
                      p.inStock
                        ? t.admin.products.makeUnavailable
                        : t.admin.products.makeAvailable
                    }
                    title={
                      p.inStock
                        ? t.admin.products.makeUnavailable
                        : t.admin.products.makeAvailable
                    }
                  >
                    <Badge variant={p.inStock ? "success" : "danger"}>
                      {p.inStock
                        ? t.admin.products.inStock
                        : t.admin.products.out}
                    </Badge>
                    {p.inStock ? (
                      <Ban className="h-3.5 w-3.5 text-limoo/45" aria-hidden />
                    ) : (
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-pistachio"
                        aria-hidden
                      />
                    )}
                  </button>
                </TD>
                <TD>
                  <div
                    className={cn(
                      "flex justify-end gap-1",
                      dir === "rtl" && "flex-row-reverse",
                    )}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={t.admin.products.edit}
                      onClick={() => {
                        setEditing({
                          ...p,
                          variants: p.variants.map(normalizeVariant),
                        });
                        setOpen(true);
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={t.admin.delete}
                      onClick={() => {
                        deleteProduct(p.id);
                        notify("success", t.admin.deleted);
                      }}
                    >
                      <Trash2 className="h-4 w-4 text-sumac" />
                    </Button>
                  </div>
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </div>
    </div>
  );
}

function DigitInput({
  value,
  onValueChange,
  className,
  placeholder,
}: {
  value: string;
  onValueChange: (next: string) => void;
  className?: string;
  placeholder?: string;
}) {
  return (
    <Input
      type="text"
      inputMode="decimal"
      dir="ltr"
      autoComplete="off"
      placeholder={placeholder}
      className={className}
      value={value}
      onChange={(e) => onValueChange(sanitizePositiveDecimal(e.target.value))}
      onKeyDown={(e) => {
        if (e.key === "-" || e.key === "e" || e.key === "E" || e.key === "+") {
          e.preventDefault();
        }
      }}
    />
  );
}

function ProductForm({
  product,
  onChange,
}: {
  product: AdminProduct;
  onChange: (p: AdminProduct) => void;
}) {
  const { t } = useLanguage();
  const categories = useAdminStore((s) => s.categories);
  const [busySlot, setBusySlot] = useState<number | null>(null);
  const fileRefs = useRef<(HTMLInputElement | null)[]>([]);
  const slots = productImageSlots(product.image, product.images, MAX_PHOTOS);
  const variants = product.variants.map(normalizeVariant);

  const set = (patch: Partial<AdminProduct>) =>
    onChange({ ...product, ...patch });

  function setVariants(next: ProductVariant[]) {
    const normalized = next.map(normalizeVariant);
    set({
      variants: normalized,
      price: cheapestVariantPrice(normalized),
      inStock: normalized.some((v) => v.inStock),
    });
  }

  function updateVariant(id: string, patch: Partial<ProductVariant>) {
    setVariants(
      variants.map((v) => {
        if (v.id !== id) return v;
        const next = { ...v, ...patch };
        const weight = next.weight ?? 0;
        const unit = next.unit ?? "g";
        return {
          ...next,
          weight,
          unit,
          label:
            weight > 0 ? formatVariantLabel(weight, unit) : next.label,
        };
      }),
    );
  }

  function updateSlot(index: number, value: string) {
    const next = [...slots];
    next[index] = value;
    onChange({ ...product, ...applyProductImageSlots(next) });
  }

  function clearSlot(index: number) {
    const next = [...slots];
    next[index] = "";
    onChange({ ...product, ...applyProductImageSlots(next) });
  }

  async function onPick(index: number, file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notifyAlert(t.admin.products.fields.photoInvalid);
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      notifyAlert(t.admin.products.fields.photoTooBig);
      return;
    }
    setBusySlot(index);
    try {
      const dataUrl = await fileToProductDataUrl(file);
      updateSlot(index, dataUrl);
    } catch {
      notifyAlert(t.admin.products.fields.photoInvalid);
    } finally {
      setBusySlot(null);
      const input = fileRefs.current[index];
      if (input) input.value = "";
    }
  }

  return (
    <div className="max-h-[min(70vh,36rem)] space-y-3 overflow-y-auto pe-1">
      <div>
        <Label>{t.admin.products.fields.photos}</Label>
        <p className="mt-0.5 text-[0.65rem] text-limoo/50">
          {t.admin.products.fields.photosHint}
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {slots.map((src, i) => (
            <div key={i} className="space-y-1.5">
              <p className="text-[0.65rem] font-medium text-limoo/55">
                {t.admin.products.fields.photoSlot.replace("{n}", String(i + 1))}
              </p>
              <div className="relative aspect-square overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--limoo)_12%,transparent)] bg-[color-mix(in_srgb,var(--peach)_35%,white)]">
                {src ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => clearSlot(i)}
                      className="absolute top-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-bg-cream/95 text-sumac shadow-sm"
                      aria-label={t.admin.products.fields.photoRemove}
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={busySlot === i}
                    onClick={() => fileRefs.current[i]?.click()}
                    className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-limoo/50 transition-colors hover:bg-peach/40 hover:text-bg-charcoal disabled:opacity-60"
                  >
                    <ImagePlus className="h-5 w-5" strokeWidth={1.75} />
                    <span className="text-[0.65rem] font-medium">
                      {busySlot === i
                        ? t.common.working
                        : t.admin.products.fields.photoAdd}
                    </span>
                  </button>
                )}
                <input
                  ref={(el) => {
                    fileRefs.current[i] = el;
                  }}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => onPick(i, e.target.files?.[0])}
                />
              </div>
              {src ? (
                <button
                  type="button"
                  onClick={() => fileRefs.current[i]?.click()}
                  className="w-full text-[0.65rem] font-medium text-saffron hover:underline"
                >
                  {t.admin.products.fields.photoAdd}
                </button>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label>{t.admin.products.fields.nameEn}</Label>
          <Input
            value={product.name.en}
            onChange={(e) =>
              set({ name: { ...product.name, en: e.target.value } })
            }
          />
        </div>
        <div>
          <Label>{t.admin.products.fields.nameFa}</Label>
          <Input
            value={product.name.fa}
            dir="rtl"
            onChange={(e) =>
              set({ name: { ...product.name, fa: e.target.value } })
            }
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <Label>{t.admin.products.fields.slug}</Label>
          <Input
            value={product.slug}
            dir="ltr"
            onChange={(e) => set({ slug: e.target.value })}
          />
        </div>
        <div>
          <Label>{t.admin.products.fields.category}</Label>
          <div className="mt-1">
            <CategorySelect
              value={product.category}
              categories={categories}
              onChange={(id) => set({ category: id })}
            />
          </div>
        </div>
      </div>

      <div>
        <Label>{t.admin.products.fields.sizes}</Label>
        <p className="mt-0.5 text-[0.65rem] text-limoo/50">
          {t.admin.products.fields.sizesHint}
        </p>
        <p className="mt-1 text-[0.65rem] text-limoo/45">
          {t.admin.products.fields.priceHint}
        </p>
        <ul className="mt-2.5 space-y-2.5">
          {variants.map((v) => (
            <li
              key={v.id}
              className="rounded-xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-[color-mix(in_srgb,var(--peach)_22%,white)] p-2.5 sm:p-3"
            >
              <div className="grid gap-2 sm:grid-cols-[1fr_7rem_1fr_auto] sm:items-end">
                <div>
                  <Label className="text-[0.65rem]">
                    {(v.unit ?? "g") === "L"
                      ? t.admin.products.fields.amountVolume
                      : (v.unit ?? "g") === "pack"
                        ? t.admin.products.fields.amountPack
                        : t.admin.products.fields.amountWeight}
                  </Label>
                  <DigitInput
                    value={
                      v.weight && v.weight > 0 ? String(v.weight) : ""
                    }
                    placeholder={
                      (v.unit ?? "g") === "pack"
                        ? "2"
                        : (v.unit ?? "g") === "L"
                          ? "0.5"
                          : "100"
                    }
                    onValueChange={(raw) =>
                      updateVariant(v.id, {
                        weight: parsePositiveDecimal(raw),
                      })
                    }
                  />
                </div>
                <div>
                  <Label className="text-[0.65rem]">
                    {t.admin.products.fields.unit}
                  </Label>
                  <select
                    value={v.unit ?? "g"}
                    onChange={(e) =>
                      updateVariant(v.id, {
                        unit: e.target.value as WeightUnit,
                      })
                    }
                    className="flex h-10 w-full rounded-xl border border-border/70 bg-bg-cream px-2 text-sm outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/25"
                  >
                    <option value="g">{t.admin.products.fields.unitG}</option>
                    <option value="kg">{t.admin.products.fields.unitKg}</option>
                    <option value="L">{t.admin.products.fields.unitL}</option>
                    <option value="pack">{t.admin.products.fields.unitPack}</option>
                  </select>
                </div>
                <div>
                  <Label className="text-[0.65rem]">
                    {t.admin.products.fields.sizePrice}
                  </Label>
                  <DigitInput
                    value={v.price > 0 ? String(v.price) : v.price === 0 ? "0" : ""}
                    placeholder="0"
                    onValueChange={(raw) =>
                      updateVariant(v.id, {
                        price: parsePositiveDecimal(raw),
                      })
                    }
                  />
                </div>
                <div className="flex items-center justify-between gap-2 sm:justify-end sm:pb-1">
                  <label className="flex items-center gap-1.5 text-xs text-limoo/70">
                    <input
                      type="checkbox"
                      checked={v.inStock}
                      onChange={(e) =>
                        updateVariant(v.id, { inStock: e.target.checked })
                      }
                    />
                    {t.admin.products.fields.sizeStock}
                  </label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={t.admin.products.fields.removeSize}
                    disabled={variants.length <= 1}
                    onClick={() =>
                      setVariants(variants.filter((x) => x.id !== v.id))
                    }
                  >
                    <Trash2 className="h-4 w-4 text-sumac" />
                  </Button>
                </div>
              </div>
              <p className="mt-1.5 text-[0.65rem] text-limoo/45">
                {v.label}
              </p>
            </li>
          ))}
        </ul>
        <Button
          type="button"
          variant="outline"
          className="mt-2.5"
          onClick={() => setVariants([...variants, emptyVariant()])}
        >
          <Plus className="h-4 w-4" />
          {t.admin.products.fields.addSize}
        </Button>
      </div>

      <div>
        <Label>{t.admin.products.fields.shortEn}</Label>
        <Textarea
          value={product.short.en}
          onChange={(e) =>
            set({ short: { ...product.short, en: e.target.value } })
          }
        />
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={Boolean(product.featured)}
            onChange={(e) => set({ featured: e.target.checked })}
          />
          {t.admin.products.featured}
        </label>
      </div>
    </div>
  );
}
