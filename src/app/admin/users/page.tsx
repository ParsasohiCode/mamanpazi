"use client";

import { toast } from "sonner";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useAdminStore } from "@/stores/adminStore";
import type { AdminUserRole } from "@/types/admin";
import { AdminPageHeader } from "@/components/admin/AdminCard";
import { Badge } from "@/components/ui/badge";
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
                <select
                  className="h-8 rounded-md border border-border/60 bg-bg-cream px-2 text-xs shadow-warm"
                  value={u.role}
                  onChange={(e) => {
                    setUserRole(u.id, e.target.value as AdminUserRole);
                    toast.success(t.admin.users.updated);
                  }}
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {t.admin.users.roles[r]}
                    </option>
                  ))}
                </select>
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
                      toast.success(t.admin.users.updated);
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
