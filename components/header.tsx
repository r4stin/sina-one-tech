"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { MenuIcon } from "lucide-react"
import { LangToggle } from "@/components/lang-toggle"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { sectionIds, type SectionId } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** Which home section is in the middle of the viewport (null on other pages). */
function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null)
  useEffect(() => {
    const elements = sectionIds.map((id) => document.getElementById(id)).filter((el) => el !== null)
    if (!elements.length) return
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id as SectionId)),
      { rootMargin: "-45% 0px -50% 0px" }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return active
}

/** A metro station dot. Orange fill = "you are here" or "live". */
export function Station({ here, className }: { here?: boolean; className?: string }) {
  return <span aria-hidden className={cn("relative block shrink-0 rounded-full border-primary bg-background transition-colors", here && "bg-live", className)} />
}

export function Logo() {
  return (
    <Link href="/#home" className="flex items-center gap-2.5 font-heading text-xl font-bold md:text-2xl">
      <span aria-hidden className="size-6 rounded-full border-[6px] border-primary" />
      ONE Tech
    </Link>
  )
}

export function Header() {
  const { t } = useI18n()
  const active = useActiveSection()

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {t.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-22 md:px-8 lg:px-16">
        <Logo />

        {/* The site is one metro line: each section is a station */}
        <nav aria-label={t.nav.main} className="relative hidden self-start pt-4 md:flex md:gap-1 lg:gap-4">
          <span aria-hidden className="absolute inset-x-11 top-[25px] h-1 rounded-full bg-primary" />
          {sectionIds.map((id) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="group flex w-22 flex-col items-center gap-1 text-[15px] font-bold text-muted-foreground hover:text-foreground aria-[current]:text-foreground"
            >
              <Station here={active === id} className={cn("size-[22px] border-4", active !== id && "group-hover:bg-accent")} />
              {t.nav.sections[id]}
              {active === id && <span className="text-xs font-medium text-live-ink">{t.nav.here}</span>}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <LangToggle />
          <Button asChild size="lg" className="hidden lg:inline-flex">
            <Link href="/#contact">{t.nav.cta}</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="size-11 rounded-xl md:hidden" aria-label={t.nav.menu}>
                <MenuIcon className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle className="font-heading text-xl">ONE Tech</SheetTitle>
              </SheetHeader>
              <nav aria-label={t.nav.main} className="relative flex flex-col gap-2 px-4">
                <span aria-hidden className="absolute bottom-7 left-[26px] top-7 w-1 rounded-full bg-primary" />
                {sectionIds.map((id) => (
                  <SheetClose asChild key={id}>
                    <Link
                      href={`/#${id}`}
                      aria-current={active === id ? "location" : undefined}
                      className="flex items-center gap-4 rounded-xl px-2 py-3 text-xl font-bold hover:bg-accent"
                    >
                      <Station here={active === id} className="size-6 border-[5px]" />
                      <span>
                        {t.nav.sections[id]}
                        {active === id && <span className="ml-2 text-sm font-medium text-live-ink">{t.nav.here}</span>}
                      </span>
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button asChild size="xl" className="mt-4">
                    <Link href="/#contact">{t.nav.cta}</Link>
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Mobile: the line stays visible, so it is always obvious where you are */}
      {active && (
        <div className="flex items-center gap-3 border-t px-5 py-3 md:hidden">
          <div aria-hidden className="relative flex items-center gap-3.5">
            <span className="absolute inset-x-1.5 top-1/2 h-[3px] -translate-y-1/2 bg-primary" />
            {sectionIds.map((id) => (
              <Station key={id} here={id === active} className="size-3.5 border-[3px]" />
            ))}
          </div>
          <p className="text-[15px]" aria-live="polite">
            <span className="sr-only">{t.nav.where}: </span>
            <strong>{t.nav.sections[active]}</strong> <span className="text-live-ink">{t.nav.here}</span>
          </p>
        </div>
      )}
    </header>
  )
}
