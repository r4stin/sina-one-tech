"use client"

import { MapPinIcon } from "lucide-react"
import { NextStop, SectionHeading } from "@/components/products"
import { useI18n } from "@/lib/i18n"

export function About() {
  const { t } = useI18n()
  return (
    <section id="about" className="border-t">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-22 lg:px-16">
        <SectionHeading title={t.about.title} text={t.about.text} />
        <ul className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-12">
          {t.about.values.map((v) => (
            <li key={v.title} className="border-t-[5px] border-primary pt-5">
              <h3 className="text-2xl font-bold tracking-[-0.02em] lg:text-[28px]">{v.title}</h3>
              <p className="mt-2 text-base leading-relaxed md:text-[17px]">{v.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 flex items-start gap-2 text-base text-muted-foreground">
          <MapPinIcon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden /> {t.about.address}
        </p>
        <NextStop href="#contact">{t.about.next}</NextStop>
      </div>
    </section>
  )
}
