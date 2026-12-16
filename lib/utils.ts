import { useCallback, useSyncExternalStore } from "react"

export { cn } from "cn"

const listeners = new Set<() => void>()

function subscribe(callback: () => void) {
  listeners.add(callback)
  window.addEventListener("storage", callback)
  return () => {
    listeners.delete(callback)
    window.removeEventListener("storage", callback)
  }
}

/**
 * localStorage value, hydration-safe.
 * Returns `undefined` on the server / first render, `null` when nothing is stored.
 */
export function useLocalStorage(
  key: string,
  fallback?: () => string
): [string | null | undefined, (value: string) => void] {
  const value = useSyncExternalStore<string | null | undefined>(
    subscribe,
    () => localStorage.getItem(key) ?? fallback?.() ?? null,
    () => undefined
  )
  const setValue = useCallback(
    (next: string) => {
      localStorage.setItem(key, next)
      listeners.forEach((listener) => listener())
    },
    [key]
  )
  return [value, setValue]
}
