"use client";

import { FormEvent, useState } from "react";
import { MapPin, Plus } from "lucide-react";
import {
  AdminDialog,
  AdminDialogClose,
  AdminDialogContent,
  AdminDialogTrigger,
} from "@/components/ui/dialog";
import { savedAddressSchema } from "@/lib/checkoutSchema";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { notify, notifyAlert } from "@/lib/notify";
import {
  type SavedAddress,
  useAccountStore,
} from "@/stores/accountStore";
import { cn } from "@/lib/utils";

type Props = {
  addresses: SavedAddress[];
  onSelect: (address: SavedAddress) => void;
  selectedId?: string | null;
};

type AddressDraft = {
  label: string;
  line1: string;
  city: string;
  province: string;
  postal: string;
};

const emptyDraft: AddressDraft = {
  label: "",
  line1: "",
  city: "",
  province: "",
  postal: "",
};

function normalizeSaved(data: AddressDraft): Omit<SavedAddress, "id"> {
  const province = data.province.trim();
  return {
    label: data.label.trim(),
    line1: data.line1.trim(),
    city: data.city.trim(),
    province:
      province.toUpperCase().length === 2
        ? province.toUpperCase()
        : province,
    postal: data.postal
      .replace(/\s+/g, "")
      .toUpperCase()
      .replace(/^([A-Z]\d[A-Z])(\d[A-Z]\d)$/, "$1 $2"),
  };
}

/** Pick or add a saved delivery address when signed in. */
export function SavedAddressPicker({
  addresses,
  onSelect,
  selectedId,
}: Props) {
  const { t, dir } = useLanguage();
  const addAddress = useAccountStore((s) => s.addAddress);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"list" | "add">("list");
  const [form, setForm] = useState<AddressDraft>(emptyDraft);
  const [errors, setErrors] = useState<
    Partial<Record<keyof AddressDraft, string>>
  >({});

  function errMsg(key?: string) {
    if (!key) return undefined;
    const map = t.account.addresses.errors;
    return map[key as keyof typeof map] ?? t.account.addresses.incomplete;
  }

  function resetAddForm() {
    setForm(emptyDraft);
    setErrors({});
    setMode("list");
  }

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) resetAddForm();
  }

  function onAdd(e: FormEvent) {
    e.preventDefault();
    const parsed = savedAddressSchema.safeParse(form);
    if (!parsed.success) {
      const next: Partial<Record<keyof AddressDraft, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (
          typeof field === "string" &&
          field in form &&
          !next[field as keyof AddressDraft]
        ) {
          next[field as keyof AddressDraft] = errMsg(issue.message);
        }
      }
      setErrors(next);
      notifyAlert(t.account.addresses.incomplete);
      return;
    }

    const created = addAddress({
      ...normalizeSaved(parsed.data),
      isDefault: addresses.length === 0,
    });
    notify("success", t.account.addresses.saved);
    onSelect(created);
    setOpen(false);
    resetAddForm();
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
    <AdminDialog open={open} onOpenChange={handleOpenChange}>
      <AdminDialogTrigger asChild>
        <button
          type="button"
          className={cn(
            "pressable flex w-full items-center justify-center gap-2 rounded-xl border border-saffron/40 bg-saffron/10 px-4 py-3 text-sm font-medium text-bg-charcoal transition-colors hover:bg-saffron/18",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <MapPin className="h-4 w-4 text-saffron" strokeWidth={1.75} />
          {addresses.length > 0
            ? t.checkout.useSavedAddress
            : t.checkout.addAddressCta}
        </button>
      </AdminDialogTrigger>

      <AdminDialogContent
        title={
          mode === "add"
            ? t.checkout.addAddressTitle
            : t.checkout.savedAddressTitle
        }
        description={
          mode === "add"
            ? t.checkout.addAddressBody
            : t.checkout.savedAddressBody
        }
      >
        {mode === "list" ? (
          <div className="space-y-3">
            {addresses.length === 0 ? (
              <p
                className={cn(
                  "rounded-xl bg-peach/40 px-3 py-2.5 text-sm text-limoo/70",
                  dir === "rtl" && "text-right",
                )}
              >
                {t.checkout.noSavedAddresses}
              </p>
            ) : (
              <ul className="space-y-2.5">
                {addresses.map((address) => {
                  const selected = selectedId === address.id;
                  return (
                    <li key={address.id}>
                      <AdminDialogClose asChild>
                        <button
                          type="button"
                          onClick={() => onSelect(address)}
                          className={cn(
                            "pressable flex w-full flex-col gap-0.5 rounded-xl border px-4 py-3 text-start transition-colors",
                            selected
                              ? "border-saffron bg-saffron/12"
                              : "border-border/60 bg-bg-cream/80 hover:border-saffron/40 hover:bg-peach/25",
                            dir === "rtl" && "text-right",
                          )}
                        >
                          <span
                            className={cn(
                              "flex items-center gap-2 text-sm font-medium text-bg-charcoal",
                              dir === "rtl" && "flex-row-reverse",
                            )}
                          >
                            {address.label}
                            {address.isDefault ? (
                              <span className="rounded-full bg-saffron/20 px-1.5 py-0.5 text-[0.65rem] font-medium text-limoo/80">
                                {t.account.addresses.default}
                              </span>
                            ) : null}
                          </span>
                          <span className="text-xs leading-relaxed text-limoo/65">
                            {address.line1}
                            <br />
                            {address.city}
                            {address.province ? `, ${address.province}` : ""}{" "}
                            {address.postal}
                          </span>
                        </button>
                      </AdminDialogClose>
                    </li>
                  );
                })}
              </ul>
            )}

            <button
              type="button"
              onClick={() => setMode("add")}
              className={cn(
                "pressable flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-saffron/45 bg-saffron/[0.06] px-4 py-3 text-sm font-medium text-bg-charcoal transition-colors hover:bg-saffron/12",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <Plus className="h-4 w-4 text-saffron" strokeWidth={2} />
              {t.account.addresses.add}
            </button>
          </div>
        ) : (
          <form onSubmit={onAdd} className="space-y-3" noValidate>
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
            <div
              className={cn(
                "flex gap-2 pt-1",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <button
                type="submit"
                className="pressable h-11 flex-1 rounded-full bg-sumac text-sm font-medium text-bg-cream hover:bg-sumac/90"
              >
                {t.account.addresses.save}
              </button>
              <button
                type="button"
                onClick={() => resetAddForm()}
                className="pressable h-11 rounded-full border border-border/60 px-4 text-sm text-limoo/70 hover:bg-muted"
              >
                {t.checkout.back}
              </button>
            </div>
          </form>
        )}
      </AdminDialogContent>
    </AdminDialog>
  );
}
