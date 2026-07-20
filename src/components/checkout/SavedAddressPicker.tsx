"use client";

import { MapPin } from "lucide-react";
import {
  AdminDialog,
  AdminDialogClose,
  AdminDialogContent,
  AdminDialogTrigger,
} from "@/components/ui/dialog";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import type { SavedAddress } from "@/stores/accountStore";
import { cn } from "@/lib/utils";

type Props = {
  addresses: SavedAddress[];
  onSelect: (address: SavedAddress) => void;
  selectedId?: string | null;
};

/** Pick a saved delivery address when the customer is signed in. */
export function SavedAddressPicker({
  addresses,
  onSelect,
  selectedId,
}: Props) {
  const { t, dir } = useLanguage();

  if (addresses.length === 0) return null;

  return (
    <AdminDialog>
      <AdminDialogTrigger asChild>
        <button
          type="button"
          className={cn(
            "pressable flex w-full items-center justify-center gap-2 rounded-xl border border-saffron/40 bg-saffron/10 px-4 py-3 text-sm font-medium text-bg-charcoal transition-colors hover:bg-saffron/18",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <MapPin className="h-4 w-4 text-saffron" strokeWidth={1.75} />
          {t.checkout.useSavedAddress}
        </button>
      </AdminDialogTrigger>

      <AdminDialogContent
        title={t.checkout.savedAddressTitle}
        description={t.checkout.savedAddressBody}
      >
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
      </AdminDialogContent>
    </AdminDialog>
  );
}
