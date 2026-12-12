"use client"

import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from "react"

// Two distinct boot moments (see 05-ANIMATIONS.md):
// - appReady   : content is ready (fonts loaded). Only PERMITS the loader to start leaving.
// - loaderGone : the loader has fully left. First-paint entrance animations wait for this.
interface AppReadyContextValue {
  appReady: boolean
  markReady: () => void
  loaderGone: boolean
  markLoaderGone: () => void
}

export const AppReadyContext = createContext<AppReadyContextValue | null>(null)

export function AppReadyProvider({ children }: { children: ReactNode }) {
  const [appReady, setAppReady] = useState(false)
  const [loaderGone, setLoaderGone] = useState(false)

  // Both flags are one-shot: once true they stay true for the whole session.
  // Hand-written memoisation, kept on purpose: consumers list these functions in effect
  // dependencies (PageLoader, PageShell...), so their identity must never change between
  // renders, which the React Compiler does not promise across a context boundary.
  const markReady = useCallback(() => setAppReady(true), [])
  const markLoaderGone = useCallback(() => setLoaderGone(true), [])

  // While appReady is false the page cannot be scrolled (05-ANIMATIONS: locked here, not in
  // components).
  useEffect(() => {
    document.body.style.overflow = appReady ? "" : "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [appReady])

  const value = useMemo(
    () => ({ appReady, markReady, loaderGone, markLoaderGone }),
    [appReady, markReady, loaderGone, markLoaderGone],
  )

  return <AppReadyContext.Provider value={value}>{children}</AppReadyContext.Provider>
}
