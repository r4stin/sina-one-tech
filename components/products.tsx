"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowDownIcon } from "lucide-react"
import { Station } from "@/components/header"
import { KORE_URL } from "@/components/hero"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export const textLink = "font-bold text-primary underline-offset-4 hover:underline"

export function SectionHeading({ title, text }: { title: string; text?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] md:text-[64px]">{title}</h2>
      {text && <p className="mt-3 text-[17px] leading-normal text-muted-foreground md:mt-4 md:text-xl">{text}</p>}
    </div>
  )
}

/** "Next stop: …": every section tells you where the line goes next. */
export function NextStop({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("mt-12 -mb-2 inline-flex items-center gap-2.5 py-2 text-lg lg:mt-14", textLink, className)}>
      <ArrowDownIcon className="size-[22px]" strokeWidth={2.5} aria-hidden />
      {children}
    </Link>
  )
}

export function Products() {
  const { t } = useI18n()
  const kore = t.products.kore

  return (
    <section id="products" className="border-t">
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-22 lg:px-16">
        <SectionHeading title={t.products.title} text={t.products.text} />

        <div className="relative mt-9 flex flex-col gap-10 lg:mt-14 lg:grid lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:gap-8 xl:gap-12">
          {/* The line: vertical on phones, horizontal on wide screens */}
          <span aria-hidden className="absolute -bottom-14 left-[13px] top-4 w-[5px] rounded-full bg-primary lg:bottom-auto lg:left-5 lg:right-0 lg:top-[18px] lg:h-1.5 lg:w-auto" />

          {/* KORE is live: the big orange interchange */}
          <article className="relative flex gap-4.5 lg:block">
            <Station here className="size-8 border-[6px] lg:size-[42px] lg:border-[7px]" />
            <div className="min-w-0">
              <p className="lg:mt-5.5">
                <span className="inline-block rounded-2xl bg-live-soft px-3 py-1 leading-snug text-[13px] font-bold text-live-ink lg:text-sm">{kore.live}</span>
              </p>
              <h3 className="mt-3 text-[46px] font-bold leading-none tracking-[-0.03em] lg:text-[60px]">KORE</h3>
              <p className="mt-3 text-xl font-medium leading-snug lg:text-[23px]">{kore.tagline}</p>
              <p className="mt-3 max-w-[30rem] text-base leading-relaxed text-foreground/80 lg:text-[17px]">{kore.description}</p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row lg:mt-6 lg:gap-3">
                <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal py-2.5 text-balance">
                  <Link href="#contact">{kore.demo}</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-auto min-h-12 whitespace-normal py-2.5 text-balance">
                  <a href={KORE_URL} target="_blank" rel="noopener noreferrer">
                    {kore.visit}
                  </a>
                </Button>
              </div>
            </div>
          </article>

          {t.products.stops.map((stop) => (
            <article key={stop.id} className="relative flex gap-4.5 lg:block">
              <Station className="mx-1 mt-1 size-6 border-[5px] lg:ml-1.5 lg:mt-1.5 lg:size-[30px] lg:border-[6px]" />
              <div className="min-w-0">
                <h3 className="text-3xl font-bold leading-tight tracking-[-0.02em] lg:mt-7 lg:text-[26px] xl:text-3xl">{stop.name}</h3>
                <p className="mt-0.5 text-[15px] text-muted-foreground lg:text-base">{stop.category}</p>
                <p className="mt-2 text-base leading-relaxed lg:mt-3 lg:text-[17px]">{stop.description}</p>
                <p className="mt-3 lg:mt-4">
                  <Link href="#contact" className={`py-3 ${textLink}`}>
                    {t.products.ask} <span className="whitespace-nowrap">{stop.name}</span>
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>

        <NextStop href="#about" className="ml-[4.5px] lg:ml-0">{t.products.next}</NextStop>
      </div>
    </section>
  )
}
