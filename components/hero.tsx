"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"

export const KORE_URL = "https://kore-hub.otech.one/"

export function Hero() {
  const { t } = useI18n()

  return (
    <section id="home" className="bg-notebook">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-8 md:px-8 md:pb-18 md:pt-16 lg:px-16">
        <p className="text-base text-muted-foreground md:text-xl">{t.hero.kicker}</p>

        {/* The idea of the whole site: a tangled scribble that turns into one clean line */}
        <div className="relative mt-6 text-[clamp(2.75rem,min(13vw,19svh),9.75rem)] md:mt-8">
          <h1 className="font-semibold leading-none tracking-[-0.035em]">
            <span className="relative block w-fit text-pencil">
              {t.hero.mess}
              {/* Sized from the first line, so any copy in any language gets fully crossed out */}
              <svg aria-hidden viewBox="0 0 720 210" preserveAspectRatio="none" className="pointer-events-none absolute -left-[0.08em] top-0 h-[1.6em] w-[118%] overflow-visible">
                <path
                  d="M40 80 C 90 10, 160 10, 150 70 S 60 140, 120 120 S 260 20, 300 60 S 230 150, 330 110 S 450 10, 470 70 S 380 140, 470 120 S 600 30, 610 80 S 540 150, 470 150 S 120 140, 60 170 S 0 198, 30 198"
                  pathLength={1}
                  fill="none"
                  className="animate-scribble stroke-primary"
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>{" "}
            <span className="flex items-center gap-[0.2em]">
              <span aria-hidden className="h-[0.1em] w-[0.7em] shrink-0 animate-straighten rounded-full bg-primary md:w-[1.3em]" />
              {t.hero.answer}
            </span>
          </h1>
        </div>

        <div className="mt-6 grid gap-6 md:mt-12 xl:grid-cols-[minmax(0,35rem)_1fr] xl:gap-20">
          <p className="max-w-2xl text-lg leading-relaxed md:text-[21px]">{t.hero.text}</p>
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild size="xl">
                <Link href="#contact">{t.hero.cta}</Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link href="#products">{t.hero.secondary}</Link>
              </Button>
            </div>
            <p className="mt-5 flex items-baseline gap-2.5 text-base leading-normal md:mt-6 md:text-[17px]">
              <span aria-hidden className="size-3 shrink-0 rounded-full bg-live" />
              <span>
                {t.hero.kore}{" "}
                <a href={KORE_URL} target="_blank" rel="noopener noreferrer" className="py-3 font-bold whitespace-nowrap text-primary underline-offset-4 hover:underline">
                  {t.hero.visitKore}
                </a>
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
