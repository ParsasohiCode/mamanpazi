"use client";

import Link from "next/link";
import {
  Banknote,
  Boxes,
  ClipboardList,
  Mail,
  MessageSquareText,
  Package,
  ShoppingBag,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatPrice } from "@/lib/products";
import { useAdminStore } from "@/stores/adminStore";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { AdminCard, AdminPageHeader } from "@/components/admin/AdminCard";
import { cn } from "@/lib/utils";

export default function AdminDashboardPage() {
  const { t, locale, dir } = useLanguage();
  const products = useAdminStore((s) => s.products);
  const orders = useAdminStore((s) => s.orders);
  const customers = useAdminStore((s) => s.customers);
  const messages = useAdminStore((s) => s.messages);
  const comments = useAdminStore((s) => s.comments);

  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const unread = messages.filter((m) => !m.read).length;
  const pendingComments = comments.filter((c) => !c.approved).length;
  const openOrders = orders.filter(
    (o) => o.status === "pending" || o.status === "processing",
  ).length;

  const stats = [
    {
      label: t.admin.stats.revenue,
      value: formatPrice(revenue, locale),
      icon: Banknote,
      tone: "saffron" as const,
    },
    {
      label: t.admin.stats.orders,
      value: String(orders.length),
      icon: ShoppingBag,
      tone: "sumac" as const,
    },
    {
      label: t.admin.stats.products,
      value: String(products.length),
      icon: Package,
      tone: "pistachio" as const,
    },
    {
      label: t.admin.stats.customers,
      value: String(customers.length),
      icon: Users,
      tone: "limoo" as const,
    },
  ];

  const alerts = [
    {
      href: "/admin/orders",
      label: t.admin.dashboard.openOrders,
      count: openOrders,
      icon: ClipboardList,
    },
    {
      href: "/admin/messages",
      label: t.admin.dashboard.unreadMessages,
      count: unread,
      icon: Mail,
    },
    {
      href: "/admin/comments",
      label: t.admin.dashboard.pendingComments,
      count: pendingComments,
      icon: MessageSquareText,
    },
  ];

  const recent = [...orders]
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    .slice(0, 5);

  const toneBg = {
    saffron: "bg-saffron/15 text-saffron",
    sumac: "bg-sumac/15 text-sumac",
    pistachio: "bg-pistachio/15 text-pistachio",
    limoo: "bg-limoo/10 text-limoo",
  };

  return (
    <div>
      <AdminPageHeader
        title={t.admin.dashboard.title}
        subtitle={t.admin.dashboard.subtitle}
        dir={dir}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <AdminCard key={s.label} className="relative overflow-hidden">
              <div
                className={cn(
                  "flex items-start justify-between gap-3",
                  dir === "rtl" && "flex-row-reverse",
                )}
              >
                <div className={dir === "rtl" ? "text-right" : "text-left"}>
                  <p className="text-xs tracking-wide text-limoo/55 uppercase">
                    {s.label}
                  </p>
                  <p className="mt-2 font-display text-2xl tabular-nums text-bg-charcoal">
                    {s.value}
                  </p>
                </div>
                <span
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                    toneBg[s.tone],
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
              </div>
            </AdminCard>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {alerts.map((a) => {
          const Icon = a.icon;
          return (
            <Link key={a.href} href={a.href} className="group block">
              <AdminCard className="transition-[transform,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-lift">
                <div
                  className={cn(
                    "flex items-center justify-between gap-3",
                    dir === "rtl" && "flex-row-reverse",
                  )}
                >
                  <div
                    className={cn(
                      "flex items-center gap-3",
                      dir === "rtl" && "flex-row-reverse",
                    )}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-muted text-limoo">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className={dir === "rtl" ? "text-right" : "text-left"}>
                      <p className="text-xs text-limoo/55">{a.label}</p>
                      <p className="font-display text-2xl tabular-nums text-bg-charcoal">
                        {a.count}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-limoo/35 transition-colors group-hover:text-saffron" />
                </div>
              </AdminCard>
            </Link>
          );
        })}
      </div>

      <AdminCard className="mt-6" padding="lg">
        <div
          className={cn(
            "mb-5 flex items-center justify-between",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <div
            className={cn(
              "flex items-center gap-2",
              dir === "rtl" && "flex-row-reverse",
            )}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-saffron/15 text-saffron">
              <Boxes className="h-4 w-4" />
            </span>
            <h2 className="font-display text-xl text-bg-charcoal">
              {t.admin.dashboard.recentOrders}
            </h2>
          </div>
          <Link
            href="/admin/orders"
            className="text-sm text-saffron hover:underline"
          >
            {t.admin.viewAll}
          </Link>
        </div>
        <ul className="space-y-2">
          {recent.map((order) => (
            <li
              key={order.id}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl bg-muted/40 px-4 py-3",
                dir === "rtl" && "flex-row-reverse",
              )}
            >
              <div className={dir === "rtl" ? "text-right" : "text-left"}>
                <p className="font-medium tabular-nums text-bg-charcoal">
                  {order.id}
                </p>
                <p className="text-xs text-limoo/55">
                  {order.customerName[locale]} · {order.city}
                </p>
              </div>
              <div
                className={cn(
                  "flex items-center gap-3",
                  dir === "rtl" && "flex-row-reverse",
                )}
              >
                <StatusBadge status={order.status} />
                <span className="min-w-[4.5rem] text-end text-sm tabular-nums text-bg-charcoal rtl:text-start">
                  {formatPrice(order.total, locale)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </AdminCard>
    </div>
  );
}
