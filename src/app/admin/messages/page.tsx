"use client";

import { notify } from "@/lib/notify";
import { CheckCheck, MailOpen, Trash2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useAdminStore } from "@/stores/adminStore";
import { AdminCard, AdminPageHeader } from "@/components/admin/AdminCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function AdminMessagesPage() {
  const { t, locale, dir } = useLanguage();
  const messages = useAdminStore((s) => s.messages);
  const markMessageRead = useAdminStore((s) => s.markMessageRead);
  const deleteMessage = useAdminStore((s) => s.deleteMessage);

  const sorted = [...messages].sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  );

  return (
    <div>
      <AdminPageHeader
        title={t.admin.messages.title}
        subtitle={t.admin.messages.subtitle}
        dir={dir}
      />

      <ul className="space-y-3">
        {sorted.map((msg) => (
          <li key={msg.id}>
            <AdminCard
              className={cn(
                !msg.read && "ring-1 ring-saffron/40",
              )}
            >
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
                    <h2 className="font-medium text-bg-charcoal">
                      {msg.subject}
                    </h2>
                    {!msg.read ? (
                      <Badge variant="warn">{t.admin.messages.unread}</Badge>
                    ) : null}
                  </div>
                  <p className="mt-1 text-xs text-limoo/55">
                    {msg.name} · <span dir="ltr">{msg.email}</span> ·{" "}
                    {new Date(msg.createdAt).toLocaleString(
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
                      markMessageRead(msg.id, !msg.read);
                      notify(
                        "success",
                        msg.read
                          ? t.admin.messages.markedUnread
                          : t.admin.messages.markedRead,
                      );
                    }}
                  >
                    {msg.read ? (
                      <MailOpen className="h-3.5 w-3.5" />
                    ) : (
                      <CheckCheck className="h-3.5 w-3.5" />
                    )}
                    {msg.read
                      ? t.admin.messages.markUnread
                      : t.admin.messages.markRead}
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => {
                      deleteMessage(msg.id);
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
                {msg.message}
              </p>
            </AdminCard>
          </li>
        ))}
      </ul>
    </div>
  );
}
