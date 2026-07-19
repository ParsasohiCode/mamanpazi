"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { useAdminAuthStore } from "@/stores/adminAuthStore";
import { notifyAuthFail, notifyAuthOk } from "@/lib/notify";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function AdminLoginPage() {
  const { t, dir, locale, toggleLocale } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const login = useAdminAuthStore((s) => s.login);
  const router = useRouter();
  const [email, setEmail] = useState("admin@mamanpazi.ca");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [shake, setShake] = useState(0);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const result = login(email, password);
    if (!result.ok) {
      setError(t.admin.auth.errors[result.error as keyof typeof t.admin.auth.errors]);
      setShake((n) => n + 1);
      notifyAuthFail(
        t.admin.auth.errors[result.error as keyof typeof t.admin.auth.errors],
      );
      return;
    }
    setError(null);
    notifyAuthOk(
      locale === "fa" ? "ورود موفق" : "Signed in successfully",
    );
    router.replace("/admin");
  }

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-16">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(165deg, color-mix(in srgb, var(--peach) 50%, white) 0%, var(--bg-cream) 40%, color-mix(in srgb, var(--apricot) 16%, var(--bg-cream)) 100%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at 30% 20%, color-mix(in srgb, var(--saffron) 28%, transparent), transparent 50%), radial-gradient(ellipse at 70% 80%, color-mix(in srgb, var(--sumac) 14%, transparent), transparent 45%)",
        }}
        aria-hidden
      />

      <motion.div
        key={shake}
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={
          error && !reduced
            ? { opacity: 1, y: 0, x: [0, -8, 8, -6, 6, 0] }
            : { opacity: 1, y: 0, x: 0 }
        }
        transition={{ duration: error ? 0.45 : 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-[color-mix(in_srgb,var(--limoo)_10%,transparent)] bg-[linear-gradient(165deg,color-mix(in_srgb,var(--peach)_40%,white),color-mix(in_srgb,var(--bg-cream)_94%,white))] p-7 shadow-[0_20px_48px_-18px_color-mix(in_srgb,var(--limoo)_28%,transparent)] md:p-9"
      >
        <div className={dir === "rtl" ? "text-right" : "text-left"}>
          <p className="text-xs font-medium tracking-[0.2em] text-saffron uppercase">
            {t.brand}
          </p>
          <h1 className="mt-2 font-display text-3xl text-bg-charcoal">
            {t.admin.auth.title}
          </h1>
          <p className="mt-2 text-sm text-limoo/70">{t.admin.auth.subtitle}</p>
        </div>

        <form onSubmit={onSubmit} className="mt-7 space-y-4" noValidate>
          <div>
            <Label htmlFor="admin-email">{t.admin.auth.email}</Label>
            <Input
              id="admin-email"
              type="email"
              autoComplete="username"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="admin-password">{t.admin.auth.password}</Label>
            <Input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              dir="ltr"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error ? (
            <p className="text-sm text-sumac" role="alert">
              {error}
            </p>
          ) : null}

          <Button type="submit" variant="accent" className="h-11 w-full">
            {t.admin.auth.submit}
          </Button>
        </form>

        <div
          className={cn(
            "mt-6 rounded-xl border border-[color-mix(in_srgb,var(--limoo)_8%,transparent)] bg-peach/35 px-4 py-3 text-xs leading-relaxed text-limoo/70",
            dir === "rtl" ? "text-right" : "text-left",
          )}
        >
          <p className="font-medium text-bg-charcoal">{t.admin.auth.demoTitle}</p>
          <p className="mt-1" dir="ltr">
            admin@mamanpazi.ca / mamanpazi
          </p>
        </div>

        <div
          className={cn(
            "mt-5 flex items-center justify-between text-sm",
            dir === "rtl" && "flex-row-reverse",
          )}
        >
          <button
            type="button"
            onClick={toggleLocale}
            className="text-limoo/60 hover:text-bg-charcoal"
          >
            {locale === "en" ? "فارسی" : "English"}
          </button>
          <Link href="/" className="text-saffron hover:underline">
            {t.admin.backToStore}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
