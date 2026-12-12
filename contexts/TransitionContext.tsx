"use client"

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
  type ReactNode,
} from "react"
import { usePathname, useRouter } from "next/navigation"
import { exitPage, killAllAnimations } from "@/utils/animations/page-transitions"
import { normalizePath } from "@/utils/path"

interface TransitionContextValue {
  isTransitioning: boolean
  // The <main> element that fades between pages (registered by PageShell)
  pageRef: RefObject<HTMLElement | null>
  registerRef: (element: HTMLElement | null) => void
  // Fades the page out and navigates. The ONLY way to change page from app code.
  navigateTo: (href: string) => Promise<void>
  // Called by PageShell once the enter animation has finished
  resetTransition: () => void
  // true when the last navigation came from the browser's back/forward buttons
  isPopRef: RefObject<boolean>
  // Scroll position saved before leaving `path`, used to restore it on back/forward
  getSavedScroll: (path: string) => number | null
}

export const TransitionContext = createContext<TransitionContextValue | null>(null)

// Fallback: if the enter animation never reports back, the lock is released after this delay
const FALLBACK_RESET_MS = 600
const SCROLL_KEY_PREFIX = "scroll:"

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [isTransitioning, setIsTransitioning] = useState(false)

  const pageRef = useRef<HTMLElement | null>(null)
  const lockRef = useRef(false)
  const isPopRef = useRef(false)
  const fallbackTimer = useRef<number | null>(null)
  // The pathname the visitor is on, readable inside async callbacks
  const pathnameRef = useRef(pathname)

  useEffect(() => {
    pathnameRef.current = pathname
  }, [pathname])

  // Back/forward buttons do not go through navigateTo: remember it so PageShell restores
  // the scroll position instead of resetting it.
  useEffect(() => {
    const onPopState = () => {
      isPopRef.current = true
    }
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  // Hand-written memoisation, kept on purpose: consumers list these functions in effect
  // dependencies (PageShell, PageLoader...), so their identity must never change between
  // renders, which the React Compiler does not promise across a context boundary.
  const registerRef = useCallback((element: HTMLElement | null) => {
    pageRef.current = element
  }, [])

  const resetTransition = useCallback(() => {
    if (fallbackTimer.current !== null) window.clearTimeout(fallbackTimer.current)
    fallbackTimer.current = null
    lockRef.current = false
    setIsTransitioning(false)
  }, [])

  const getSavedScroll = useCallback((path: string): number | null => {
    try {
      const saved = sessionStorage.getItem(SCROLL_KEY_PREFIX + normalizePath(path))
      return saved === null ? null : Number(saved)
    } catch {
      return null
    }
  }, [])

  const navigateTo = useCallback(
    async (href: string) => {
      // 1. No queuing: a second click during a transition is ignored
      if (lockRef.current) return
      // 2. Lock BEFORE any await
      lockRef.current = true
      setIsTransitioning(true)
      isPopRef.current = false

      // Remember where the visitor was, for the back button
      const leavingPath = pathnameRef.current
      try {
        sessionStorage.setItem(SCROLL_KEY_PREFIX + normalizePath(leavingPath), String(window.scrollY))
      } catch {
        // Storage blocked: back/forward simply lands at the top
      }

      // 3. FIRST: the server request starts with the click and runs during the fade
      router.push(href, { scroll: false })

      // 6. Fallback in case nothing releases the lock
      fallbackTimer.current = window.setTimeout(resetTransition, FALLBACK_RESET_MS)

      // 4. Fade the old page out
      const page = pageRef.current
      if (page) await exitPage(page)

      // 5. Kill the old page's animations, but ONLY if the new page has not already landed:
      // afterwards this would kill the NEW page's tweens and ScrollTriggers.
      if (pathnameRef.current === leavingPath) killAllAnimations(page)
    },
    [router, resetTransition],
  )

  const value = useMemo(
    () => ({
      isTransitioning,
      pageRef,
      registerRef,
      navigateTo,
      resetTransition,
      isPopRef,
      getSavedScroll,
    }),
    [isTransitioning, registerRef, navigateTo, resetTransition, getSavedScroll],
  )

  return <TransitionContext.Provider value={value}>{children}</TransitionContext.Provider>
}
