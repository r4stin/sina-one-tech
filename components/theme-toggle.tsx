"use client"

import { useEffect } from "react"
import { MoonIcon, SunIcon } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { useLocalStorage } from "@/lib/utils"

const systemTheme = () => (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")

// The first paint is themed by the inline script in app/[locale]/layout.tsx, which applies the same rule.
export function ThemeToggle() {
  const { t } = useI18n()
  const [theme, setTheme] = useLocalStorage("theme", systemTheme)
  const dark = theme === "dark"

  // Also re-applies the class after React resets <html> attributes (dev remount, soft navigation).
  useEffect(() => {
    if (theme) document.documentElement.classList.toggle("dark", dark)
  }, [theme, dark])

  return (
    <button
      type="button"
      aria-label={t.nav.darkTheme}
      aria-pressed={theme ? dark : undefined}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="grid size-11 place-items-center rounded-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      {/* Both icons rendered, CSS shows one: correct from the first paint, before React knows the theme */}
      <MoonIcon aria-hidden className="size-5 dark:hidden" />
      <SunIcon aria-hidden className="hidden size-5 dark:block" />
    </button>
  )
}
