"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  dictionaries,
  LOCALE_STORAGE_KEY,
  type Dictionary,
  type Locale,
} from "./translations";

export const LOCALE_CHOSEN_KEY = "mamanpazi-locale-chosen";

type LanguageContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Dictionary;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  /** True until the visitor picks a language (first visit). */
  needsLocaleChoice: boolean;
  chooseLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

type LocaleSnapshot = { locale: Locale; chosen: boolean };

let memorySnap: LocaleSnapshot = { locale: "en", chosen: true };
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function readStorage(): LocaleSnapshot {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
    const chosen = window.localStorage.getItem(LOCALE_CHOSEN_KEY) === "1";
    const locale = stored === "fa" || stored === "en" ? stored : "en";
    return { locale, chosen };
  } catch {
    return { locale: "en", chosen: true };
  }
}

function subscribe(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  const onStorage = (e: StorageEvent) => {
    if (
      e.key === LOCALE_STORAGE_KEY ||
      e.key === LOCALE_CHOSEN_KEY ||
      e.key === null
    ) {
      memorySnap = readStorage();
      applyDocumentLocale(memorySnap.locale);
      onStoreChange();
    }
  };
  window.addEventListener("storage", onStorage);
  // Hydrate from storage on first subscribe (client only)
  const next = readStorage();
  if (
    next.locale !== memorySnap.locale ||
    next.chosen !== memorySnap.chosen
  ) {
    memorySnap = next;
    applyDocumentLocale(next.locale);
    queueMicrotask(onStoreChange);
  }
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): LocaleSnapshot {
  return memorySnap;
}

function getServerSnapshot(): LocaleSnapshot {
  return { locale: "en", chosen: true };
}

function applyDocumentLocale(locale: Locale) {
  const dir = locale === "fa" ? "rtl" : "ltr";
  document.documentElement.lang = locale;
  document.documentElement.dir = dir;
}

function writeLocale(locale: Locale, chosen: boolean) {
  window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  if (chosen) window.localStorage.setItem(LOCALE_CHOSEN_KEY, "1");
  memorySnap = { locale, chosen };
  applyDocumentLocale(locale);
  emit();
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLocale = useCallback((next: Locale) => {
    writeLocale(next, memorySnap.chosen);
  }, []);

  const chooseLocale = useCallback((next: Locale) => {
    writeLocale(next, true);
  }, []);

  const toggleLocale = useCallback(() => {
    writeLocale(memorySnap.locale === "en" ? "fa" : "en", memorySnap.chosen);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale: snap.locale,
      dir: snap.locale === "fa" ? "rtl" : "ltr",
      t: dictionaries[snap.locale] as Dictionary,
      setLocale,
      toggleLocale,
      needsLocaleChoice: !snap.chosen,
      chooseLocale,
    }),
    [snap.locale, snap.chosen, setLocale, toggleLocale, chooseLocale],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
