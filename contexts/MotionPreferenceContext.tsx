"use client"

import {
  createContext,
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import type { MotionPreference } from "@/types/motion"

// Three layers (05-ANIMATIONS.md):
// 1. System: the OS-level `prefers-reduced-motion`
// 2. App override: setPreference("reduced" | "full") from the visible toggle in the footer (components/ui/MotionToggle.tsx)
// 3. Persistent: the override is kept in localStorage under "motion-preference"
const STORAGE_KEY = "motion-preference"
const SYSTEM_QUERY = "(prefers-reduced-motion: reduce)"

interface MotionPreferenceContextValue {
  // The effective preference after layering the app override over the system setting
  preference: MotionPreference
  setPreference: (preference: MotionPreference) => void
}

export const MotionPreferenceContext = createContext<MotionPreferenceContextValue | null>(null)

// System preference, live, server-safe (the server assumes full motion).
function subscribeToSystem(onChange: () => void) {
  const media = window.matchMedia(SYSTEM_QUERY)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}
const getSystemReduced = () => window.matchMedia(SYSTEM_QUERY).matches
const getServerSystemReduced = () => false

// Stored override: localStorage emits no event, so the subscription is a no-op.
const subscribeNoop = () => () => {}
function getStoredOverride(): MotionPreference | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === "reduced" || stored === "full" ? stored : null
  } catch {
    // Private mode or blocked storage
    return null
  }
}
const getServerStoredOverride = () => null

export function MotionPreferenceProvider({ children }: { children: ReactNode }) {
  const systemReduced = useSyncExternalStore(subscribeToSystem, getSystemReduced, getServerSystemReduced)
  const storedOverride = useSyncExternalStore(subscribeNoop, getStoredOverride, getServerStoredOverride)

  // A choice made during this visit wins over the stored one without re-reading storage
  const [override, setOverride] = useState<MotionPreference | null>(null)

  // Hand-written memoisation, kept on purpose: consumers list these functions in effect
  // dependencies (every animation hook), so their identity must never change between
  // renders, which the React Compiler does not promise across a context boundary.
  const setPreference = useCallback((next: MotionPreference) => {
    setOverride(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage blocked: the choice still applies until the page is closed
    }
  }, [])

  const preference: MotionPreference = override ?? storedOverride ?? (systemReduced ? "reduced" : "full")
  const value = useMemo(() => ({ preference, setPreference }), [preference, setPreference])

  return <MotionPreferenceContext.Provider value={value}>{children}</MotionPreferenceContext.Provider>
}
