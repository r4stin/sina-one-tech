import type { Metadata } from "next"
import { Atkinson_Hyperlegible_Next, Familjen_Grotesk } from "next/font/google"
import { Analytics } from "@/components/analytics"
import { ConsentBanner } from "@/components/consent-banner"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { ConsentProvider } from "@/lib/consent"
import { I18nProvider } from "@/lib/i18n"
import "./globals.css"

// Atkinson Hyperlegible: designed for maximum legibility, for readers of every age and eyesight.
// No metric overrides exist for it in next/font, so skip the generated fallback (avoids a build warning).
const sans = Atkinson_Hyperlegible_Next({ variable: "--font-sans", subsets: ["latin"], adjustFontFallback: false })
const display = Familjen_Grotesk({ variable: "--font-display", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ONE Tech: software, AI and automation, made to measure",
  description: "ONE Tech builds software, AI and automation made to measure for your industry. Difficult? Not for us.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <I18nProvider>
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
