import type { Metadata } from "next"
import { Atkinson_Hyperlegible_Next, Schibsted_Grotesk } from "next/font/google"
import { Analytics } from "@/components/analytics"
import { ConsentBanner } from "@/components/consent-banner"
import { Footer } from "@/components/footer"
import { HashScroll } from "@/components/hash-scroll"
import { Header } from "@/components/header"
import { ConsentProvider } from "@/lib/consent"
import { notFound } from "next/navigation"
import { isLocale } from "@/lib/content"
import { I18nProvider } from "@/lib/i18n"
import "../globals.css"

// Atkinson Hyperlegible: designed for maximum legibility, for readers of every age and eyesight.
// No metric overrides exist for it in next/font, so skip the generated fallback (avoids a build warning).
const sans = Atkinson_Hyperlegible_Next({ variable: "--font-sans", subsets: ["latin"], adjustFontFallback: false })
const display = Schibsted_Grotesk({ variable: "--font-display", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ONE Tech: software, AI and automation, made to measure",
  description: "ONE Tech builds software, AI and automation made to measure for your industry. It's a mess? It was.",
}

// Runs before the first paint, so a dark page never flashes light. Same rule as components/theme-toggle.tsx:
// the visitor's choice, else their system setting.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`

// Both languages are prerendered; proxy.ts picks one per visitor, so the first paint is already in their language.
export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "it" }]
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params
  // proxy.ts only ever rewrites to en/it; anything else (e.g. /robots.txt, which skips the proxy) is a real 404.
  if (!isLocale(locale)) notFound()
  return (
    // suppressHydrationWarning: the theme script adds "dark" to <html> before React hydrates.
    <html lang={locale} data-scroll-behavior="smooth" className={`${sans.variable} ${display.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <HashScroll />
        <I18nProvider initialLocale={locale}>
          <ConsentProvider>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <ConsentBanner />
            <Analytics />
          </ConsentProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
