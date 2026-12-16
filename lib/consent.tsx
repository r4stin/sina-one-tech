"use client"

import { createContext, useContext, useState } from "react"
import { useLocalStorage } from "@/lib/utils"

export type Consent = "accepted" | "refused"

type ConsentState = {
  /** undefined = not known yet (server render), null = visitor hasn't chosen */
  consent: Consent | null | undefined
  bannerOpen: boolean
  choose: (consent: Consent) => void
  openPreferences: () => void
}

const ConsentContext = createContext<ConsentState | null>(null)

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const [stored, setStored] = useLocalStorage("cookie-consent")
  const [reopened, setReopened] = useState(false)
  const consent = stored === "accepted" || stored === "refused" ? stored : stored === undefined ? undefined : null

  function choose(next: Consent) {
    const revoked = consent === "accepted" && next === "refused"
    setStored(next)
    setReopened(false)
    // An already-loaded script can't be unloaded: reload so it's gone.
    if (revoked) window.location.reload()
  }

  return (
    <ConsentContext.Provider
      value={{ consent, bannerOpen: consent === null || reopened, choose, openPreferences: () => setReopened(true) }}
    >
      {children}
    </ConsentContext.Provider>
  )
}

export function useConsent() {
  const ctx = useContext(ConsentContext)
  if (!ctx) throw new Error("useConsent must be used inside <ConsentProvider>")
  return ctx
}
