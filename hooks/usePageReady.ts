"use client"

// Boot signal: waits for fonts + a minimum delay, then marks the app ready so the PageLoader
// can leave. Called ONCE, in PageShell (never in a page): appReady is a one-shot flag.
import { useEffect } from "react"
import { useMarkReady } from "@/hooks/useAppReady"

// Minimum time before the app counts as ready: prevents a flicker on fast connections
const MIN_READY_DELAY_MS = 600

export function usePageReady() {
  const markReady = useMarkReady()

  useEffect(() => {
    let cancelled = false
    const minimumDelay = new Promise<void>((resolve) => setTimeout(resolve, MIN_READY_DELAY_MS))

    // Whatever happens (fonts failing included), the loader must never stay forever
    Promise.all([document.fonts.ready, minimumDelay])
      .then(() => {
        if (!cancelled) markReady()
      })
      .catch(() => {
        if (!cancelled) markReady()
      })

    return () => {
      cancelled = true
    }
  }, [markReady])
}
