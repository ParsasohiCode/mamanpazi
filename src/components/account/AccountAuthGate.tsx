"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { usePrefersReducedMotion } from "@/lib/motion/reducedMotion";
import { notifyAuthFail, notifyAuthOk } from "@/lib/notify";
import { useAccountStore } from "@/stores/accountStore";
import { cn } from "@/lib/utils";

export function AccountAuthGate() {
  const { t, locale, dir } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const signIn = useAccountStore((s) => s.signIn);
  const signUp = useAccountStore((s) => s.signUp);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("guest@mamanpazi.ca");
  const [password, setPassword] = useState("mamanpazi");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (mode === "signin") {
      const result = signIn(email, password);
      if (!result.ok) {
        notifyAuthFail(
          result.error === "empty"
            ? t.account.auth.empty
            : t.account.auth.badCredentials,
        );
        return;
      }
      notifyAuthOk(t.account.auth.welcomeBack);
      return;
    }
    const result = signUp(name, email, password);
    if (!result.ok) {
      notifyAuthFail(
        result.error === "exists"
          ? t.account.auth.exists
          : t.account.auth.empty,
      );
      return;
    }
    notifyAuthOk(t.account.auth.welcomeNew);
  }

  return (
    <div className="mf-page">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "mx-auto w-full max-w-md rounded-2xl border border-saffron/20 bg-[color-mix(in_srgb,var(--bg-cream)_90%,white)] p-5 shadow-warm sm:rounded-3xl sm:p-8",
          dir === "rtl" ? "text-right" : "text-left",
        )}
      >
        <p className="text-[0.65rem] font-medium tracking-[0.18em] text-saffron uppercase sm:text-xs sm:tracking-[0.2em]">
          {t.brand}
        </p>
        <h1 className="mt-2 font-display text-[1.65rem] leading-tight text-bg-charcoal sm:text-3xl">
          {mode === "signin" ? t.account.auth.signInTitle : t.account.auth.signUpTitle}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-limoo/70">
          {t.account.auth.subtitle}
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-3.5" noValidate>
          {mode === "signup" ? (
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-limoo/65">
                {t.account.fields.displayName}
              </span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 w-full rounded-xl border border-border/60 bg-bg-cream/80 px-3.5 text-base outline-none focus:ring-2 focus:ring-saffron sm:text-sm"
                required
              />
            </label>
          ) : null}
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-limoo/65">
              {t.account.fields.email}
            </span>
            <input
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 w-full rounded-xl border border-border/60 bg-bg-cream/80 px-3.5 text-base outline-none focus:ring-2 focus:ring-saffron sm:text-sm"
              required
              autoComplete="username"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-limoo/65">
              {t.account.auth.password}
            </span>
            <input
              type="password"
              dir="ltr"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 w-full rounded-xl border border-border/60 bg-bg-cream/80 px-3.5 text-base outline-none focus:ring-2 focus:ring-saffron sm:text-sm"
              required
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
            />
          </label>
          <button
            type="submit"
            className="pressable mt-2 h-11 w-full rounded-full bg-sumac text-sm font-medium text-bg-cream hover:bg-sumac/90"
          >
            {mode === "signin" ? t.account.auth.signIn : t.account.auth.signUp}
          </button>
        </form>

        <p className="mt-5 text-sm text-limoo/65">
          {mode === "signin" ? t.account.auth.noAccount : t.account.auth.hasAccount}{" "}
          <button
            type="button"
            className="font-medium text-saffron hover:underline"
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          >
            {mode === "signin" ? t.account.auth.signUp : t.account.auth.signIn}
          </button>
        </p>

        <div className="mt-5 rounded-xl bg-peach/40 px-3.5 py-3 text-xs leading-relaxed text-limoo/75">
          <p className="font-medium text-bg-charcoal">{t.account.auth.demoTitle}</p>
          <p className="mt-1" dir="ltr">
            guest@mamanpazi.ca · mamanpazi
          </p>
          <p className="mt-1">
            {locale === "fa"
              ? "همه‌چیز فقط روی این دستگاه ذخیره می‌شود — بک‌اند واقعی نیست."
              : "Everything stays on this device — no real backend."}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
