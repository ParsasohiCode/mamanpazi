"use client";

import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { notify } from "@/lib/notify";
import { useAdminStore } from "@/stores/adminStore";
import type { AdminUserRole } from "@/types/admin";
import { AdminPageHeader } from "@/components/admin/AdminCard";
import { Badge } from "@/components/ui/badge";
import { AnimatedSelect } from "@/components/ui/animated-select";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { cn } from "@/lib/utils";

const ROLES: AdminUserRole[] = ["admin", "editor", "viewer"];

export default function AdminUsersPage() {
  const { t, locale, dir } = useLanguage();
  const users = useAdminStore((s) => s.users);
  const setUserActive = useAdminStore((s) => s.setUserActive);
  const setUserRole = useAdminStore((s) => s.setUserRole);

  return (
    <div>
      <AdminPageHeader
        title={t.admin.users.title}
        subtitle={t.admin.users.subtitle}
        dir={dir}
      />

      <Table>
        <THead>
          <tr>
            <TH>{t.admin.users.cols.name}</TH>
            <TH>{t.admin.users.cols.email}</TH>
            <TH>{t.admin.users.cols.role}</TH>
            <TH>{t.admin.users.cols.status}</TH>
          </tr>
        </THead>
        <TBody>
          {users.map((u) => (
            <TR key={u.id}>
              <TD className="font-medium">{u.name[locale]}</TD>
              <TD dir="ltr">{u.email}</TD>
              <TD>
                <AnimatedSelect
                  value={u.role}
                  options={ROLES.map((r) => ({
                    value: r,
                    label: t.admin.users.roles[r],
                  }))}
                  onChange={(v) => {
                    setUserRole(u.id, v as AdminUserRole);
                    notify("success", t.admin.users.updated);
                  }}
                  className="text-xs [&_button]:h-8 [&_button]:min-w-[6.5rem] [&_button]:rounded-lg [&_button]:px-2.5 [&_button]:text-xs"
                  align={dir === "rtl" ? "end" : "start"}
                />
              </TD>
              <TD>
                <div
                  className={cn(
                    "flex items-center gap-2",
                    dir === "rtl" && "flex-row-reverse",
                  )}
                >
                  <Badge variant={u.active ? "success" : "danger"}>
                    {u.active ? t.admin.users.active : t.admin.users.inactive}
                  </Badge>
                  <button
                    type="button"
                    className="text-xs text-saffron hover:underline"
                    onClick={() => {
                      setUserActive(u.id, !u.active);
                      notify("success", t.admin.users.updated);
                    }}
                  >
                    {u.active
                      ? t.admin.users.deactivate
                      : t.admin.users.activate}
                  </button>
                </div>
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>
    </div>
  );
}
