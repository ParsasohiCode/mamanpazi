"use client";

import { toast } from "sonner";
import {
  ToastNotice,
  type ToastKind,
} from "@/components/ui/toast-notice";

export type { ToastKind };

/** Branded event toasts — graded colors + animated icons. */
export function notify(
  kind: ToastKind,
  title: string,
  opts?: {
    description?: string;
    action?: { label: string; onClick: () => void };
    duration?: number;
  },
) {
  const duration = opts?.duration ?? 4200;

  return toast.custom(
    (id) => (
      <ToastNotice
        kind={kind}
        title={title}
        description={opts?.description}
        duration={duration}
        action={opts?.action}
        onDismiss={() => toast.dismiss(id)}
      />
    ),
    { duration },
  );
}

export const notifyCartAdded = (name: string) =>
  notify("cart-add", name, { description: "Added to your basket" });

export const notifyCartRemoved = () =>
  notify("cart-remove", "Removed from basket");

export const notifyAuthOk = (msg: string) => notify("auth-success", msg);
export const notifyAuthFail = (msg: string) => notify("auth-error", msg);
export const notifyEmailSent = (msg: string) => notify("email-sent", msg);
export const notifyOrderPlaced = (msg: string) => notify("order-placed", msg);
export const notifyRatingSaved = (msg: string) => notify("rating-saved", msg);
export const notifyAlert = (msg: string) => notify("alert", msg);
export const notifySuccess = (msg: string) => notify("success", msg);
export const notifyError = (msg: string) => notify("error", msg);
export const notifyWarn = (msg: string) => notify("alert", msg);
