"use client"

import Link from "next/link"
import { Logo } from "@/components/header"
import { sectionIds } from "@/lib/content"
import { useConsent } from "@/lib/consent"
import { useI18n } from "@/lib/i18n"

const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/otech-one/" },
  { name: "Instagram", href: "https://www.instagram.com/onetech.one" },
  { name: "YouTube", href: "https://www.youtube.com/@Onetech22" },
]

const linkClass = "py-1 text-base text-muted-foreground transition-colors hover:text-foreground hover:underline underline-offset-4"

export function Footer() {
  const { t } = useI18n()
  const { openPreferences } = useConsent()

  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.5fr_1fr_1fr] md:px-8 lg:px-16">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-base text-muted-foreground">{t.footer.tagline}</p>
          <p className="mt-3 text-base text-muted-foreground">{t.about.address}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-col items-start gap-2">
          {sectionIds.map((id) => (
            <Link key={id} href={`/#${id}`} className={linkClass}>
              {t.nav.sections[id]}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-2">
          <Link href="/privacy" className={linkClass}>
            {t.footer.privacy}
          </Link>
          <button type="button" onClick={openPreferences} className={linkClass}>
            {t.footer.cookies}
          </button>
          {socials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {s.name} ↗
            </a>
          ))}
        </div>
      </div>
      <p className="border-t px-5 py-6 text-center text-sm text-muted-foreground">{t.footer.rights}</p>
    </footer>
  )
}
