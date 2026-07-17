"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { formatPrice } from "@/lib/products";
import { useAdminStore } from "@/stores/adminStore";
import { AdminPageHeader } from "@/components/admin/AdminCard";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";

export default function AdminCustomersPage() {
  const { t, locale, dir } = useLanguage();
  const customers = useAdminStore((s) => s.customers);
  const sorted = [...customers].sort((a, b) => b.spent - a.spent);

  return (
    <div>
      <AdminPageHeader
        title={t.admin.customers.title}
        subtitle={t.admin.customers.subtitle}
        dir={dir}
      />

      <Table>
        <THead>
          <tr>
            <TH>{t.admin.customers.cols.name}</TH>
            <TH>{t.admin.customers.cols.email}</TH>
            <TH>{t.admin.customers.cols.location}</TH>
            <TH>{t.admin.customers.cols.orders}</TH>
            <TH>{t.admin.customers.cols.spent}</TH>
          </tr>
        </THead>
        <TBody>
          {sorted.map((c) => (
            <TR key={c.id}>
              <TD className="font-medium">{c.name[locale]}</TD>
              <TD className="text-limoo/70" dir="ltr">
                {c.email}
              </TD>
              <TD>
                {c.city}, {c.province}
              </TD>
              <TD className="tabular-nums">{c.orders}</TD>
              <TD className="tabular-nums">{formatPrice(c.spent, locale)}</TD>
            </TR>
          ))}
        </TBody>
      </Table>
    </div>
  );
}
