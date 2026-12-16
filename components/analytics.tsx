"use client"

import Script from "next/script"
import { useConsent } from "@/lib/consent"

/** Tracking is loaded only after explicit consent, never before. */
export function Analytics() {
  const { consent } = useConsent()
  return consent === "accepted" ? <Script src="/mock-analytics.js" strategy="afterInteractive" /> : null
}
