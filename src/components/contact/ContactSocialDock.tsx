"use client";

import Link from "next/link";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/ui/dock";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

const SOCIAL = [
  {
    id: "instagram",
    href: "https://instagram.com/mamanpaz",
    color: "text-[#C13584]",
    bg: "bg-[color-mix(in_srgb,#C13584_12%,white)]",
    Icon: InstagramIcon,
  },
  {
    id: "whatsapp",
    href: "https://wa.me/16045550100",
    color: "text-[#25D366]",
    bg: "bg-[color-mix(in_srgb,#25D366_14%,white)]",
    Icon: WhatsAppIcon,
  },
  {
    id: "telegram",
    href: "https://t.me/mamanpaz",
    color: "text-[#229ED9]",
    bg: "bg-[color-mix(in_srgb,#229ED9_14%,white)]",
    Icon: TelegramIcon,
  },
] as const;

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.95.57 3.77 1.56 5.32L2 22l4.99-1.64a9.86 9.86 0 0 0 5.05 1.36h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2Zm5.76 13.99c-.24.67-1.4 1.23-1.93 1.31-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.6-2.9-1.26-4.79-4.2-4.93-4.39-.14-.2-1.16-1.54-1.16-2.94 0-1.4.73-2.08.99-2.36.26-.28.57-.35.76-.35h.55c.17 0 .41-.07.64.49.24.58.82 2 .89 2.14.07.14.12.3.02.49-.1.2-.14.32-.28.49-.14.17-.3.38-.42.51-.14.14-.28.29-.12.57.16.28.71 1.17 1.53 1.89 1.05.93 1.94 1.22 2.22 1.36.28.14.44.12.6-.07.17-.2.7-.81.88-1.09.19-.28.37-.23.62-.14.26.1 1.63.77 1.91.91.28.14.47.21.54.33.07.12.07.68-.17 1.35Z" />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M21.8 4.3 2.9 11.6c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.9 5.7c.2.6.4.8 1 .8.6 0 .9-.3 1.2-.6l2.9-2.8 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.3-1.5Z" />
    </svg>
  );
}

/** Floating Apple-style social dock — Instagram, WhatsApp, Telegram. */
export function ContactSocialDock({ className }: { className?: string }) {
  const { t, locale } = useLanguage();

  const labels = {
    instagram: "Instagram",
    whatsapp: "WhatsApp",
    telegram: locale === "fa" ? "تلگرام" : "Telegram",
  } as const;

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2",
        className,
      )}
    >
      <div className="pointer-events-auto absolute bottom-2 left-1/2 max-w-full -translate-x-1/2">
        <p className="mb-1.5 text-center text-[0.65rem] font-medium tracking-[0.18em] text-saffron uppercase">
          {t.contact.socialEyebrow}
        </p>
        <Dock className="items-end" magnification={80} distance={150} panelHeight={64}>
          {SOCIAL.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labels[item.id]}
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-bg-cream"
            >
              <DockItem
                className={cn(
                  "aspect-square rounded-full",
                  item.bg,
                  "shadow-[0_4px_12px_-4px_color-mix(in_srgb,var(--limoo)_18%,transparent)]",
                )}
              >
                <DockLabel>{labels[item.id]}</DockLabel>
                <DockIcon>
                  <span
                    className={cn(
                      "flex h-full w-full items-center justify-center",
                      item.color,
                    )}
                  >
                    <item.Icon className="h-full w-full p-[18%]" />
                  </span>
                </DockIcon>
              </DockItem>
            </Link>
          ))}
        </Dock>
      </div>
    </div>
  );
}
