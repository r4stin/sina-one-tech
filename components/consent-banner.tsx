"use client"

import Link from "next/link"
import { CookieIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useConsent } from "@/lib/consent"
import { useI18n } from "@/lib/i18n"

export function ConsentBanner() {
  const { t } = useI18n()
  const { bannerOpen, choose } = useConsent()
  if (!bannerOpen) return null

  return (
    <div
      role="dialog"
      aria-labelledby="consent-title"
      aria-describedby="consent-text"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl lg:bottom-6 lg:left-6 lg:right-auto lg:mx-0 lg:max-w-md rounded-3xl border-2 border-foreground bg-card p-5 shadow-2xl sm:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
    >
      <div className="flex items-center gap-2">
        <CookieIcon className="size-5 text-primary" aria-hidden />
        <h2 id="consent-title" className="font-sans text-xl font-bold tracking-normal">
          {t.consent.title}
        </h2>
      </div>
      <p id="consent-text" className="mt-2 text-base leading-relaxed text-muted-foreground">
        {t.consent.text}{" "}
        <Link href="/privacy" className="font-bold text-primary underline underline-offset-4">
          {t.consent.policy}
        </Link>
      </p>
      {/* GDPR: refusing must be as easy as accepting, so both buttons look and weigh the same */}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <Button size="lg" variant="outline" className="h-auto min-h-12 whitespace-normal px-3 py-2" onClick={() => choose("refused")}>
          {t.consent.refuse}
        </Button>
        <Button size="lg" variant="outline" className="h-auto min-h-12 whitespace-normal px-3 py-2" onClick={() => choose("accepted")}>
          {t.consent.accept}
        </Button>
      </div>
    </div>
  )
}
