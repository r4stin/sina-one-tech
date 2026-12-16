"use client"

import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"

export default function PrivacyPage() {
  const { t } = useI18n()
  return (
    <article className="mx-auto max-w-2xl px-5 py-12 sm:px-8 sm:py-20">
      <Button asChild size="lg" variant="outline">
        <Link href="/">
          <ArrowLeftIcon /> {t.privacy.back}
        </Link>
      </Button>
      <h1 className="mt-8 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[56px]">{t.privacy.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{t.privacy.updated}</p>
      {t.privacy.sections.map((s) => (
        <section key={s.title} className="mt-10">
          <h2 className="text-2xl font-bold">{s.title}</h2>
          {s.body.map((p) => (
            <p key={p} className="mt-3 text-[17px] leading-relaxed">
              {p}
            </p>
          ))}
        </section>
      ))}
    </article>
  )
}
