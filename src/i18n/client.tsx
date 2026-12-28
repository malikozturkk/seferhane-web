"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { Locale } from "./config";
import type { Messages } from "./messages";

type I18nContextValue = { locale: Locale; messages: Partial<Messages> };

const I18nContext = createContext<I18nContextValue | null>(null);

/** Doğrudan kullanılmaz; `ClientMessages` ile kurulur. İç içe kullanıldığında metinler birleşir. */
export function I18nProvider({ locale, messages, children }: I18nContextValue & { children: ReactNode }) {
  const parent = useContext(I18nContext);
  const value = useMemo(
    () => ({ locale, messages: { ...parent?.messages, ...messages } }),
    [locale, messages, parent],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useLocale ve useMessages, ClientMessages içinde kullanılmalıdır.");
  return context;
}

export const useLocale = () => useI18n().locale;

/** İstemci bileşeninin metinleri; bölümü sayfadaki ya da layout'taki `ClientMessages` göndermiş olmalıdır. */
export function useMessages<K extends keyof Messages>(namespace: K): Messages[K] {
  const section = useI18n().messages[namespace];
  if (!section) throw new Error(`"${namespace}" metinleri istemciye gönderilmedi (ClientMessages).`);
  return section as Messages[K];
}
