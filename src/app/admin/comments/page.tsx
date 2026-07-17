"use client";

import { notify } from "@/lib/notify";
import { Check, Trash2, X } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useAdminStore } from "@/stores/adminStore";
import { AdminCard, AdminPageHeader } from "@/components/admin/AdminCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function AdminCommentsPage() {
  const { t, locale, dir } = useLanguage();
  const comments = useAdminStore((s) => s.comments);
  const setCommentApproved = useAdminStore((s) => s.setCommentApproved);
  const deleteComment = useAdminStore((s) => s.deleteComment);

  const sorted = [...comments].sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  );

  return (
    <div>
      <AdminPageHeader
        title={t.admin.comments.title}
        subtitle={t.admin.comments.subtitle}
        dir={dir}
      />

      <ul className="space-y-3">
        {sorted.map((c) => (
          <li key={c.id}>
            <AdminCard>
              <div
                className={cn(
                  "flex flex-wrap items-start justify-between gap-3",
                  dir === "rtl" && "flex-row-reverse",
                )}
              >
                <div className={dir === "rtl" ? "text-right" : "text-left"}>
                  <div
                    className={cn(
                      "flex flex-wrap items-center gap-2",
                      dir === "rtl" && "flex-row-reverse",
                    )}
                  >
                    <p className="font-medium text-bg-charcoal">
                      {c.productName[locale]}
                    </p>
                    <Badge variant={c.approved ? "success" : "warn"}>
                      {c.approved
                        ? t.admin.comments.approved
                        : t.admin.comments.pending}
                    </Badge>
                    <span className="text-xs tabular-nums text-saffron">
                      {"★".repeat(c.rating)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-limoo/55">
                    {c.author} ·{" "}
                    {new Date(c.createdAt).toLocaleDateString(
                      locale === "fa" ? "fa-IR" : "en-CA",
                    )}
                  </p>
                </div>
                <div
                  className={cn(
                    "flex gap-2",
                    dir === "rtl" && "flex-row-reverse",
                  )}
                >
                  <Button
                    size="sm"
                    variant="soft"
                    onClick={() => {
                      setCommentApproved(c.id, !c.approved);
                      notify("success", t.admin.comments.updated);
                    }}
                  >
                    {c.approved ? (
                      <X className="h-3.5 w-3.5" />
                    ) : (
                      <Check className="h-3.5 w-3.5" />
                    )}
                    {c.approved
                      ? t.admin.comments.unapprove
                      : t.admin.comments.approve}
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => {
                      deleteComment(c.id);
                      notify("success", t.admin.deleted);
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {t.admin.delete}
                  </Button>
                </div>
              </div>
              <p
                className={cn(
                  "mt-3 text-sm leading-relaxed text-limoo/75",
                  dir === "rtl" ? "text-right" : "text-left",
                )}
              >
                {c.body[locale]}
              </p>
            </AdminCard>
          </li>
        ))}
      </ul>
    </div>
  );
}
