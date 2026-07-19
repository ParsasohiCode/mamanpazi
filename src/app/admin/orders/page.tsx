"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/checkoutSchema";
import { formatPrice } from "@/lib/products";
import { notify } from "@/lib/notify";
import { useAdminStore } from "@/stores/adminStore";
import type { OrderStatus } from "@/types/admin";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { AdminPageHeader } from "@/components/admin/AdminCard";
import { AnimatedSelect } from "@/components/ui/animated-select";
import { Badge } from "@/components/ui/badge";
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
        subtitle={t.admin.orders.subtitle.replace(
          "{amount}",
          formatPrice(FREE_SHIPPING_THRESHOLD, locale),
        )}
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
                  <div className="flex flex-col gap-1">
                    <span>{formatPrice(order.total, locale)}</span>
                    {order.total >= FREE_SHIPPING_THRESHOLD ? (
                      <Badge variant="success" className="w-fit text-[0.65rem]">
                        {t.admin.orders.freeShip}
                      </Badge>
                    ) : null}
                  </div>
                </TD>
                <TD>
                  <div
                    className={cn(
                      "flex flex-col gap-2 sm:flex-row sm:items-center",
                      dir === "rtl" && "sm:flex-row-reverse",
                    )}
                  >
                    <StatusBadge status={order.status} />
                    <AnimatedSelect
                      value={order.status}
                      options={STATUSES.map((s) => ({
                        value: s,
                        label: t.admin.orderStatus[s],
                      }))}
                      onChange={(v) => {
                        setOrderStatus(order.id, v as OrderStatus);
                        notify("success", t.admin.orders.statusUpdated);
                      }}
                      className="text-xs [&_button]:h-8 [&_button]:min-w-[7.5rem] [&_button]:rounded-lg [&_button]:px-2.5 [&_button]:text-xs"
                      align={dir === "rtl" ? "end" : "start"}
                    />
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
