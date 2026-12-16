"use client"

import Link from "next/link"
import { useRouter, useSelectedLayoutSegment } from "next/navigation"
import { useEffect, useRef, useState, type MouseEvent } from "react"
import { MenuIcon, XIcon } from "lucide-react"
import { LangToggle } from "@/components/lang-toggle"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { sectionIds, type SectionId } from "@/lib/content"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/** Which home section is in the middle of the viewport ("home" until measured; null on other pages). */
function useActiveSection() {
  // Not usePathname(): the page is prerendered at /en or /it and served at /, so server and browser would disagree.
  const onHome = useSelectedLayoutSegment() === null
  const [active, setActive] = useState<SectionId | null>(null)
  useEffect(() => {
    if (!onHome) return
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          setActive(e.target.id as SectionId)
          // Keep the URL in step with the scroll; pass history.state through so Next's router isn't confused.
          if (location.hash !== `#${e.target.id}`) history.replaceState(history.state, "", `#${e.target.id}`)
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [onHome])
  return onHome ? (active ?? "home") : null
}

/** A metro station dot. Orange fill = "you are here" or "live". */
export function Station({ here, className }: { here?: boolean; className?: string }) {
  return <span aria-hidden className={cn("relative block shrink-0 rounded-full border-primary bg-background transition-colors", here && "bg-live", className)} />
}

/** The ONE ring. SVG, so it stays round and whole at any zoom; nudged down to sit on the text's optical centre. */
function Ring() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-6 shrink-0 overflow-visible text-primary">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="6" />
    </svg>
  )
}

export function Logo() {
  return (
    <Link href="/#home" className="flex items-center gap-2.5 py-2 font-heading text-xl font-bold md:text-2xl">
      <Ring />
      ONE Tech
    </Link>
  )
}

export function Header() {
  const { t } = useI18n()
  const active = useActiveSection()
  const router = useRouter()
  // The menu locks page scroll while open, so a jump started inside it gets lost: close first, then jump.
  const [menuOpen, setMenuOpen] = useState(false)
  const target = useRef<SectionId | null>(null)
  const jumpFromMenu = (e: MouseEvent, id: SectionId) => {
    e.preventDefault()
    target.current = id
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {t.nav.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-24 md:px-8 lg:px-16">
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
          <div className="flex items-center">
            <ThemeToggle />
            <LangToggle />
          </div>
          <Button asChild size="lg" className="hidden lg:inline-flex">
            <Link href="/#contact">{t.nav.cta}</Link>
          </Button>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="size-11 rounded-xl md:hidden" aria-label={t.nav.menu}>
                <MenuIcon className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="data-[side=right]:w-[85%]"
              showCloseButton={false}
              onCloseAutoFocus={(e) => {
                if (!target.current) return
                e.preventDefault()
                // Same hash as now: the router won't scroll, so do it here.
                if (location.pathname === "/" && location.hash === `#${target.current}`) document.getElementById(target.current)?.scrollIntoView()
                else router.push(`/#${target.current}`)
                target.current = null
              }}
            >
              <SheetHeader className="flex-row items-center justify-between px-5 pt-3">
                <SheetTitle className="flex items-center gap-2.5 font-heading text-xl font-bold">
                  <Ring />
                  ONE Tech
                </SheetTitle>
                <SheetClose asChild>
                  <Button variant="ghost" size="icon" className="size-11 rounded-xl" aria-label={t.nav.close}>
                    <XIcon className="size-6" />
                  </Button>
                </SheetClose>
              </SheetHeader>
              <nav aria-label={t.nav.main} className="flex flex-col gap-6 px-4">
                <div className="relative flex flex-col gap-2">
                  <span aria-hidden className="absolute bottom-7 left-[18px] top-7 w-1 rounded-full bg-primary" />
                  {sectionIds.map((id) => (
                    <Link
                      key={id}
                      href={`/#${id}`}
                      onClick={(e) => jumpFromMenu(e, id)}
                      aria-current={active === id ? "location" : undefined}
                      className="flex items-center gap-4 rounded-xl px-2 py-3 text-xl font-bold hover:bg-accent"
                    >
                      <Station here={active === id} className="size-6 border-[5px]" />
                      <span>
                        {t.nav.sections[id]}
                        {active === id && <span className="ml-2 text-sm font-medium whitespace-nowrap text-live-ink">{t.nav.here}</span>}
                      </span>
                    </Link>
                  ))}
                </div>
                <Button asChild size="xl">
                  <Link href="/#contact" onClick={(e) => jumpFromMenu(e, "contact")}>
                    {t.nav.cta}
                  </Link>
                </Button>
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
