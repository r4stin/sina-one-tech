"use client"

import { createContext, useContext, useEffect } from "react"
import { content, type Dictionary, type Locale } from "@/lib/content"
import { useLocalStorage } from "@/lib/utils"

type I18n = { locale: Locale; setLocale: (locale: Locale) => void; t: Dictionary }

const I18nContext = createContext<I18n | null>(null)

const browserLocale = () => (navigator.language.toLowerCase().startsWith("it") ? "it" : "en")

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [stored, setStored] = useLocalStorage("locale", browserLocale)
  const locale: Locale = stored === "it" ? "it" : "en"

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <I18nContext.Provider value={{ locale, setLocale: setStored, t: content[locale] }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>")
  return ctx
}
