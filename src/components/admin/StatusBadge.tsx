"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/types/admin";

export function StatusBadge({ status }: { status: OrderStatus | string }) {
  const { t } = useLanguage();
  const variant =
    status === "fulfilled"
      ? "success"
      : status === "cancelled"
        ? "danger"
        : status === "pending"
          ? "warn"
          : status === "shipped"
            ? "saffron"
            : "default";

  return (
    <Badge variant={variant}>
      {t.admin.orderStatus[status as keyof typeof t.admin.orderStatus] ?? status}
    </Badge>
  );
}
