"use client"

import { useEffect } from "react"

const scrollToHash = () => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()

/**
 * Section links always land on their section:
 * - <Link> ignores a click on the hash you're already at (at /#contact, "Book a demo" did nothing);
 * - a reload restores the old scroll position instead of going back to the section in the URL.
 */
export function HashScroll() {
  useEffect(() => {
    if (location.hash) {
      history.scrollRestoration = "manual"
      scrollToHash()
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a")
      // The mobile menu closes first and jumps after (header.tsx), so leave its links alone.
      if (!a?.hash || a.hash !== location.hash || a.pathname !== location.pathname || a.closest("[role=dialog]")) return
      scrollToHash()
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])
  return null
}
