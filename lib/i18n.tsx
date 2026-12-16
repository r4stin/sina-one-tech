"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { content, type Dictionary, type Locale } from "@/lib/content"

type I18n = { locale: Locale; setLocale: (locale: Locale) => void; t: Dictionary }

const I18nContext = createContext<I18n | null>(null)

export function I18nProvider({ initialLocale, children }: { initialLocale: Locale; children: React.ReactNode }) {
  const [locale, setLocaleState] = useState(initialLocale)

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  function setLocale(next: Locale) {
    // proxy.ts reads it, so the next page load is served in this language.
    document.cookie = `locale=${next}; path=/; max-age=31536000; SameSite=Lax`
    setLocaleState(next)
  }

  return <I18nContext.Provider value={{ locale, setLocale, t: content[locale] }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>")
  return ctx
}
