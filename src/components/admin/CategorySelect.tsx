"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, ImagePlus, Plus, X } from "lucide-react";
import {
  AdminDialog,
  AdminDialogContent,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fileToProductDataUrl } from "@/lib/productImages";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { notify, notifyAlert } from "@/lib/notify";
import { useAdminStore } from "@/stores/adminStore";
import type { AdminCategory } from "@/types/admin";
import { cn } from "@/lib/utils";

type SelectProps = {
  value: string;
  categories: AdminCategory[];
  onChange: (categoryId: string) => void;
  className?: string;
};

/** Warm custom category dropdown — last item opens “add new” modal. */
export function CategorySelect({
  value,
  categories,
  onChange,
  className,
}: SelectProps) {
  const { t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected =
    categories.find((c) => c.id === value) ??
    categories.find((c) => c.name === value) ??
    null;

  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div ref={rootRef} className={cn("relative w-full", className)}>
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "flex h-11 w-full items-center gap-2.5 rounded-xl border px-2.5 text-left transition-colors",
            "border-[color-mix(in_srgb,var(--limoo)_14%,transparent)]",
            "bg-[linear-gradient(180deg,color-mix(in_srgb,var(--peach)_40%,white),color-mix(in_srgb,var(--bg-cream)_94%,white))]",
            "shadow-[0_1px_0_color-mix(in_srgb,#fff_70%,transparent)_inset]",
            "hover:border-saffron/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron/40",
            open && "border-saffron/40 ring-2 ring-saffron/25",
          )}
        >
          {selected ? (
            <>
              <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-peach/50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selected.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium text-bg-charcoal">
                {selected.name}
              </span>
            </>
          ) : (
            <span className="min-w-0 flex-1 truncate px-1 text-sm text-limoo/45">
              {t.admin.products.fields.categorySelect}
            </span>
          )}
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-limoo/50 transition-transform",
              open && "rotate-180",
            )}
          />
        </button>

        <AnimatePresence>
          {open ? (
            <motion.ul
              id={listId}
              role="listbox"
              initial={reduced ? false : { opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "absolute z-30 mt-1.5 max-h-64 w-full overflow-y-auto rounded-xl border p-1.5",
                "border-[color-mix(in_srgb,var(--limoo)_12%,transparent)]",
                "bg-[color-mix(in_srgb,var(--bg-cream)_97%,white)]",
                "shadow-[0_16px_36px_-14px_color-mix(in_srgb,var(--limoo)_28%,transparent)]",
              )}
            >
              {categories.map((cat) => {
                const active = cat.id === value || cat.name === value;
                return (
                  <li key={cat.id} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange(cat.id);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-lg px-2 py-2 text-left transition-colors",
                        active
                          ? "bg-saffron/20 text-bg-charcoal"
                          : "text-limoo/85 hover:bg-peach/50 hover:text-bg-charcoal",
                      )}
                    >
                      <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full bg-peach/40">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={cat.image}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-medium">
                        {cat.name}
                      </span>
                      {active ? (
                        <Check className="h-4 w-4 shrink-0 text-saffron" />
                      ) : null}
                    </button>
                  </li>
                );
              })}
              <li className="mt-1 border-t border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setAddOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2 py-2.5 text-left text-sm font-medium text-saffron transition-colors hover:bg-saffron/15"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-saffron/20">
                    <Plus className="h-4 w-4" strokeWidth={2} />
                  </span>
                  {t.admin.products.fields.categoryAddNew}
                </button>
              </li>
            </motion.ul>
          ) : null}
        </AnimatePresence>
      </div>

      <AddCategoryModal
        open={addOpen}
        onOpenChange={setAddOpen}
        onCreated={(cat) => onChange(cat.id)}
      />
    </>
  );
}

function AddCategoryModal({
  open,
  onOpenChange,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated: (cat: AdminCategory) => void;
}) {
  const { t } = useLanguage();
  const addCategory = useAdminStore((s) => s.addCategory);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setName("");
      setImage("");
      setBusy(false);
    }
  }, [open]);

  async function onPick(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notifyAlert(t.admin.products.fields.photoInvalid);
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      notifyAlert(t.admin.products.fields.photoTooBig);
      return;
    }
    setBusy(true);
    try {
      setImage(await fileToProductDataUrl(file, { maxEdge: 800, quality: 0.75 }));
    } catch {
      notifyAlert(t.admin.products.fields.photoInvalid);
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  function submit() {
    const trimmed = name.trim();
    if (!trimmed) {
      notifyAlert(t.admin.products.fields.categoryNameRequired);
      return;
    }
    if (!image) {
      notifyAlert(t.admin.products.fields.categoryImageRequired);
      return;
    }
    const created = addCategory({ name: trimmed, image });
    if (!created) {
      notifyAlert(t.admin.products.fields.categoryExists);
      return;
    }
    notify("success", t.admin.products.fields.categoryAdded);
    onCreated(created);
    onOpenChange(false);
  }

  return (
    <AdminDialog open={open} onOpenChange={onOpenChange}>
      <AdminDialogContent
        title={t.admin.products.fields.categoryModalTitle}
        description={t.admin.products.fields.categoryModalBody}
        overlayClassName="z-[100]"
        className="z-[101] max-w-md"
      >
        <div className="space-y-4">
          <div>
            <Label>{t.admin.products.fields.categoryNew}</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.admin.products.fields.categoryNew}
              className="mt-1"
              autoFocus
            />
          </div>

          <div>
            <Label>{t.admin.products.fields.categoryPhoto}</Label>
            <div className="mt-1.5 flex items-center gap-3">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[color-mix(in_srgb,var(--limoo)_12%,transparent)] bg-peach/40">
                {image ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setImage("")}
                      className="absolute top-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-bg-cream/95 text-sumac shadow-sm"
                      aria-label={t.admin.products.fields.photoRemove}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => fileRef.current?.click()}
                    className="flex h-full w-full flex-col items-center justify-center gap-1 text-limoo/50 hover:bg-peach/50 hover:text-bg-charcoal disabled:opacity-60"
                  >
                    <ImagePlus className="h-5 w-5" />
                    <span className="text-[0.6rem] font-medium">
                      {busy
                        ? t.common.working
                        : t.admin.products.fields.photoAdd}
                    </span>
                  </button>
                )}
              </div>
              {image ? (
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="text-sm font-medium text-saffron hover:underline"
                >
                  {t.admin.products.fields.photoAdd}
                </button>
              ) : (
                <p className="text-xs leading-relaxed text-limoo/55">
                  {t.admin.products.fields.categoryPhotoHint}
                </p>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => onPick(e.target.files?.[0])}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              {t.common.close}
            </Button>
            <Button variant="accent" onClick={submit}>
              {t.admin.products.fields.categoryAdd}
            </Button>
          </div>
        </div>
      </AdminDialogContent>
    </AdminDialog>
  );
}
