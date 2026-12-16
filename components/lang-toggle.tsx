"use client"

import type { Locale } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const options: { value: Locale; label: string; name: string }[] = [
  { value: "it", label: "IT", name: "Italiano" },
  { value: "en", label: "EN", name: "English" },
]

export function LangToggle() {
  const { locale, setLocale, t } = useI18n()
  return (
    <div role="group" aria-label={t.nav.language} className="flex gap-0.5 text-[15px] font-bold">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-label={`${o.label}, ${o.name}`}
          aria-pressed={locale === o.value}
          onClick={() => setLocale(o.value)}
          className={cn(
            "min-h-11 min-w-11 rounded-lg px-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
            locale === o.value && "bg-accent text-foreground"
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
