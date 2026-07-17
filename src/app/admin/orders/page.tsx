"use client";

import { toast } from "sonner";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatPrice } from "@/lib/products";
import { useAdminStore } from "@/stores/adminStore";
import type { OrderStatus } from "@/types/admin";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { AdminPageHeader } from "@/components/admin/AdminCard";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { cn } from "@/lib/utils";

const STATUSES: OrderStatus[] = [
  "pending",
  "processing",
  "shipped",
  "fulfilled",
  "cancelled",
];

export default function AdminOrdersPage() {
  const { t, locale, dir } = useLanguage();
  const orders = useAdminStore((s) => s.orders);
  const setOrderStatus = useAdminStore((s) => s.setOrderStatus);

  const sorted = [...orders].sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  );

  return (
    <div>
      <AdminPageHeader
        title={t.admin.orders.title}
        subtitle={t.admin.orders.subtitle}
        dir={dir}
      />

      <Table>
          <THead>
            <tr>
              <TH>{t.admin.orders.cols.id}</TH>
              <TH>{t.admin.orders.cols.customer}</TH>
              <TH>{t.admin.orders.cols.total}</TH>
              <TH>{t.admin.orders.cols.status}</TH>
              <TH>{t.admin.orders.cols.date}</TH>
            </tr>
          </THead>
          <TBody>
            {sorted.map((order) => (
              <TR key={order.id}>
                <TD className="font-medium tabular-nums">{order.id}</TD>
                <TD>
                  <p>{order.customerName[locale]}</p>
                  <p className="text-xs text-limoo/50">
                    {order.city}, {order.province}
                  </p>
                </TD>
                <TD className="tabular-nums">
                  {formatPrice(order.total, locale)}
                </TD>
                <TD>
                  <div
                    className={cn(
                      "flex flex-col gap-2 sm:flex-row sm:items-center",
                      dir === "rtl" && "sm:flex-row-reverse",
                    )}
                  >
                    <StatusBadge status={order.status} />
                    <select
                      className="h-8 rounded-md border border-border/60 bg-bg-cream px-2 text-xs"
                      value={order.status}
                      onChange={(e) => {
                        setOrderStatus(order.id, e.target.value as OrderStatus);
                        toast.success(t.admin.orders.statusUpdated);
                      }}
                      aria-label={t.admin.orders.cols.status}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {t.admin.orderStatus[s]}
                        </option>
                      ))}
                    </select>
                  </div>
                </TD>
                <TD className="tabular-nums text-limoo/60">
                  {new Date(order.createdAt).toLocaleDateString(
                    locale === "fa" ? "fa-IR" : "en-CA",
                  )}
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
    </div>
  );
}
