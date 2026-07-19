"use client";

import { useMemo, useState } from "react";
import { notify, notifyAlert } from "@/lib/notify";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatPrice } from "@/lib/products";
import { useAdminStore } from "@/stores/adminStore";
import type { AdminProduct } from "@/types/admin";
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
import { cn } from "@/lib/utils";

const emptyProduct = (): AdminProduct => ({
  id: `new-${Date.now()}`,
  slug: "",
  category: "spices",
  name: { en: "", fa: "" },
  price: 0,
  currency: "CAD",
  image: "/images/food/5973138738449681890.jpg",
  accent: "#E2A227",
  short: { en: "", fa: "" },
  description: { en: "", fa: "" },
  variants: [
    {
      id: "default",
      label: "1",
      price: 0,
      inStock: true,
    },
  ],
  featured: false,
  inStock: true,
});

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
    upsertProduct({
      ...editing,
      slug: editing.slug.trim(),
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
                  <p className="font-medium text-bg-charcoal">
                    {p.name[locale]}
                  </p>
                  <p className="text-xs tabular-nums text-limoo/45">{p.slug}</p>
                </TD>
                <TD>{p.category}</TD>
                <TD className="tabular-nums">
                  {formatPrice(p.price, locale)}
                </TD>
                <TD>
                  <Badge variant={p.inStock ? "success" : "danger"}>
                    {p.inStock ? t.admin.products.inStock : t.admin.products.out}
                  </Badge>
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
                        setEditing(p);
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

function ProductForm({
  product,
  onChange,
}: {
  product: AdminProduct;
  onChange: (p: AdminProduct) => void;
}) {
  const { t } = useLanguage();
  const set = (patch: Partial<AdminProduct>) =>
    onChange({ ...product, ...patch });

  return (
    <div className="space-y-3">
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
      <div className="grid gap-3 sm:grid-cols-3">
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
          <Input
            value={product.category}
            onChange={(e) => set({ category: e.target.value })}
          />
        </div>
        <div>
          <Label>{t.admin.products.fields.price}</Label>
          <Input
            type="number"
            min={0}
            value={product.price}
            onChange={(e) => {
              const price = Number(e.target.value) || 0;
              set({
                price,
                variants: product.variants.map((v, i) =>
                  i === 0 ? { ...v, price } : v,
                ),
              });
            }}
          />
          <p className="mt-1 text-[0.65rem] text-limoo/50">
            {t.admin.products.fields.priceHint}
          </p>
        </div>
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
            checked={Boolean(product.inStock)}
            onChange={(e) => set({ inStock: e.target.checked })}
          />
          {t.admin.products.inStock}
        </label>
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
