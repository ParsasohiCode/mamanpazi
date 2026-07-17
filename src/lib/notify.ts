import { toast } from "sonner";

type ToastKind =
  | "cart-add"
  | "cart-remove"
  | "auth-success"
  | "auth-error"
  | "email-sent"
  | "order-placed"
  | "rating-saved"
  | "alert"
  | "success"
  | "error";

const KIND_STYLE: Record<
  ToastKind,
  { border: string; icon: string }
> = {
  "cart-add": { border: "#f28c28", icon: "🛒" },
  "cart-remove": { border: "#e04e2a", icon: "🗑️" },
  "auth-success": { border: "#7a9a4a", icon: "✓" },
  "auth-error": { border: "#e04e2a", icon: "!" },
  "email-sent": { border: "#ffb347", icon: "✉" },
  "order-placed": { border: "#f28c28", icon: "🍲" },
  "rating-saved": { border: "#ffb347", icon: "★" },
  alert: { border: "#ff6b35", icon: "!" },
  success: { border: "#7a9a4a", icon: "✓" },
  error: { border: "#e04e2a", icon: "!" },
};

/** Animated event toasts — use instead of raw sonner for branded feedback. */
export function notify(
  kind: ToastKind,
  title: string,
  opts?: {
    description?: string;
    action?: { label: string; onClick: () => void };
    duration?: number;
  },
) {
  const style = KIND_STYLE[kind];
  const duration = opts?.duration ?? 4200;
  return toast(title, {
    description: opts?.description,
    duration,
    style: {
      ["--toast-duration" as string]: `${duration}ms`,
      borderLeft: `3px solid ${style.border}`,
    },
    action: opts?.action,
  });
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
