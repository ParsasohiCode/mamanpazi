"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  Mail,
  Package,
  ShoppingBag,
  Star,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastGrade = "success" | "error" | "warn" | "info";

export type ToastKind =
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

export const TOAST_META: Record<
  ToastKind,
  { grade: ToastGrade; Icon: LucideIcon; label: string }
> = {
  "cart-add": { grade: "success", Icon: ShoppingBag, label: "Cart" },
  "cart-remove": { grade: "warn", Icon: Trash2, label: "Removed" },
  "auth-success": { grade: "success", Icon: CheckCircle2, label: "Signed in" },
  "auth-error": { grade: "error", Icon: XCircle, label: "Sign in failed" },
  "email-sent": { grade: "success", Icon: Mail, label: "Email" },
  "order-placed": { grade: "success", Icon: Package, label: "Order" },
  "rating-saved": { grade: "success", Icon: Star, label: "Rating" },
  alert: { grade: "warn", Icon: AlertTriangle, label: "Notice" },
  success: { grade: "success", Icon: CheckCircle2, label: "Success" },
  error: { grade: "error", Icon: XCircle, label: "Error" },
};

type GradeTheme = {
  shell: string;
  iconWrap: string;
  icon: string;
  title: string;
  description: string;
  progress: string;
  action: string;
};

/** Brand-aligned grade surfaces — success green, error red, warn yellow, info saffron */
export const GRADE_THEME: Record<ToastGrade, GradeTheme> = {
  success: {
    shell:
      "border-pistachio/40 bg-[color-mix(in_srgb,#1a2e14_92%,var(--pistachio))]",
    iconWrap: "bg-pistachio/25 ring-pistachio/40",
    icon: "text-pistachio",
    title: "text-green-50",
    description: "text-green-100/80",
    progress: "bg-pistachio",
    action: "bg-pistachio text-[#142210] hover:bg-pistachio/90",
  },
  error: {
    shell:
      "border-sumac/45 bg-[color-mix(in_srgb,#2a1210_92%,var(--sumac))]",
    iconWrap: "bg-sumac/25 ring-sumac/40",
    icon: "text-red-300",
    title: "text-red-50",
    description: "text-red-100/80",
    progress: "bg-sumac",
    action: "bg-sumac text-bg-cream hover:bg-sumac/90",
  },
  warn: {
    shell:
      "border-amber-400/45 bg-[color-mix(in_srgb,#2a2210_92%,#e8b84a)]",
    iconWrap: "bg-amber-400/20 ring-amber-400/40",
    icon: "text-amber-300",
    title: "text-amber-50",
    description: "text-amber-100/80",
    progress: "bg-amber-400",
    action: "bg-amber-400 text-[#2a2210] hover:bg-amber-300",
  },
  info: {
    shell:
      "border-saffron/40 bg-[color-mix(in_srgb,#2a1c10_92%,var(--saffron))]",
    iconWrap: "bg-saffron/25 ring-saffron/40",
    icon: "text-apricot",
    title: "text-orange-50",
    description: "text-orange-100/80",
    progress: "bg-saffron",
    action: "bg-saffron text-bg-charcoal hover:bg-apricot",
  },
};

type ToastNoticeProps = {
  kind: ToastKind;
  title: string;
  description?: string;
  duration: number;
  action?: { label: string; onClick: () => void };
  onDismiss: () => void;
};

function AnimatedToastIcon({
  kind,
  className,
}: {
  kind: ToastKind;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const { Icon, grade } = TOAST_META[kind];
  const theme = GRADE_THEME[grade];

  const motionProps = reduced
    ? {}
    : kind === "cart-add"
      ? {
          animate: { y: [0, -3, 0], rotate: [0, -8, 8, 0] },
          transition: { duration: 0.55, ease: "easeOut" as const },
        }
      : kind === "cart-remove"
        ? {
            animate: { x: [0, -3, 3, -2, 0], rotate: [0, -6, 6, 0] },
            transition: { duration: 0.45 },
          }
        : kind === "email-sent"
          ? {
              animate: { y: [4, -2, 0], x: [0, 2, 0], opacity: [0.6, 1] },
              transition: { duration: 0.5 },
            }
          : kind === "order-placed"
            ? {
                animate: { scale: [0.85, 1.08, 1], rotate: [0, -4, 0] },
                transition: {
                  duration: 0.5,
                  type: "spring" as const,
                  stiffness: 280,
                },
              }
            : kind === "rating-saved"
              ? {
                  animate: { scale: [0.7, 1.2, 1], rotate: [0, -20, 20, 0] },
                  transition: { duration: 0.55 },
                }
              : kind === "alert" ||
                  kind === "auth-error" ||
                  kind === "error"
                ? {
                    animate: { scale: [1, 1.12, 1], rotate: [0, -8, 8, 0] },
                    transition: { duration: 0.4 },
                  }
                : {
                    animate: { scale: [0.75, 1.1, 1] },
                    transition: {
                      type: "spring" as const,
                      stiffness: 360,
                      damping: 16,
                    },
                  };

  return (
    <motion.span
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1",
        theme.iconWrap,
        className,
      )}
      {...motionProps}
    >
      <Icon
        className={cn("h-5 w-5", theme.icon)}
        strokeWidth={1.75}
        fill={kind === "rating-saved" ? "currentColor" : "none"}
        aria-hidden
      />
    </motion.span>
  );
}

export function ToastNotice({
  kind,
  title,
  description,
  duration,
  action,
  onDismiss,
}: ToastNoticeProps) {
  const reduced = useReducedMotion();
  const { grade } = TOAST_META[kind];
  const theme = GRADE_THEME[grade];

  return (
    <motion.div
      layout
      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      data-toast-grade={grade}
      data-toast-kind={kind}
      role="status"
      className={cn(
        "relative flex w-[min(92vw,22.5rem)] items-start gap-3 overflow-hidden rounded-2xl border p-3.5 shadow-lift",
        theme.shell,
      )}
      style={{ ["--toast-duration" as string]: `${duration}ms` }}
    >
      <AnimatedToastIcon kind={kind} />

      <div className="min-w-0 flex-1 pt-0.5">
        <p className={cn("text-sm font-semibold leading-snug", theme.title)}>
          {title}
        </p>
        {description ? (
          <p className={cn("mt-0.5 text-xs leading-relaxed", theme.description)}>
            {description}
          </p>
        ) : null}
        {action ? (
          <button
            type="button"
            onClick={() => {
              action.onClick();
              onDismiss();
            }}
            className={cn(
              "pressable mt-2.5 inline-flex h-8 items-center rounded-full px-3 text-xs font-semibold",
              theme.action,
            )}
          >
            {action.label}
          </button>
        ) : null}
      </div>

      <button
        type="button"
        onClick={onDismiss}
        className={cn(
          "pressable -me-0.5 -mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full opacity-70 hover:opacity-100",
          theme.title,
        )}
        aria-label="Dismiss"
      >
        <X className="h-3.5 w-3.5" strokeWidth={2} />
      </button>

      <span
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 h-[3px]",
          "origin-left rtl:origin-right",
          theme.progress,
          "animate-[mamanpazi-toast-progress_var(--toast-duration,4200ms)_linear_forwards]",
        )}
        aria-hidden
      />
    </motion.div>
  );
}
