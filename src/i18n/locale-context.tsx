"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Locale } from "@/types";
import { t } from "./messages";

type LocaleContextValue = {
  locale: Locale;
  toggleLocale: () => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("zh");

  useEffect(() => {
    const saved = window.localStorage.getItem("locale") as Locale | null;
    if (saved === "zh" || saved === "en") {
      setLocale(saved);
    }
  }, []);

  const value = useMemo(
    () => ({
      locale,
      toggleLocale: () => {
        setLocale((prev) => {
          const next = prev === "zh" ? "en" : "zh";
          window.localStorage.setItem("locale", next);
          return next;
        });
      },
    }),
    [locale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}

export function useI18n() {
  const { locale } = useLocale();
  return t(locale);
}
