"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const AdminDialog = Dialog.Root;
export const AdminDialogTrigger = Dialog.Trigger;
export const AdminDialogClose = Dialog.Close;

export function AdminDialogContent({
  children,
  className,
  overlayClassName,
  title,
  description,
}: {
  children: React.ReactNode;
  className?: string;
  overlayClassName?: string;
  title: string;
  description?: string;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay
        className={cn(
          "fixed inset-0 z-[90] bg-bg-charcoal/50 backdrop-blur-[2px] data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
          overlayClassName,
        )}
      />
      <Dialog.Content
        className={cn(
          "fixed top-1/2 left-1/2 z-[91] max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_35%,white),color-mix(in_srgb,var(--bg-cream)_94%,white))] p-5 shadow-[0_20px_48px_-18px_color-mix(in_srgb,var(--limoo)_24%,transparent)] outline-none md:p-6",
          "data-[state=open]:animate-[admin-dialog-in_0.28s_cubic-bezier(0.16,1,0.3,1)]",
          className,
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <Dialog.Title className="font-display text-2xl text-bg-charcoal">
              {title}
            </Dialog.Title>
            {description ? (
              <Dialog.Description className="mt-1 text-sm text-limoo/65">
                {description}
              </Dialog.Description>
            ) : (
              <Dialog.Description className="sr-only">{title}</Dialog.Description>
            )}
          </div>
          <Dialog.Close className="flex h-8 w-8 items-center justify-center rounded-full bg-muted hover:bg-limoo/15">
            <X className="h-4 w-4" />
          </Dialog.Close>
        </div>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  );
}
