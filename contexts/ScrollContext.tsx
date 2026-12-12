"use client"

import { createContext, useEffect, useMemo, useRef, type ReactNode } from "react"
import { initLenis, destroyLenis, getLenis } from "@/lib/lenis"

// Everything that moves the page goes through here. NEVER call window.scrollTo anywhere
// else: Lenis owns the scroll on desktop and silently ignores native scroll calls.
interface ScrollContextValue {
  scrollToTop: () => void
  scrollToY: (y: number) => void
  // Smooth scroll to an element (used for #hash links such as /#contact)
  scrollToElement: (element: Element) => void
  // Freezes the page behind a modal (menu, lightbox): Lenis stops and the document cannot
  // scroll. unlockScroll() gives the scroll back. Called by <Modal> only.
  lockScroll: () => void
  unlockScroll: () => void
}

export const ScrollContext = createContext<ScrollContextValue | null>(null)

// Lenis (smooth wheel) only runs on desktop: touch devices keep native momentum scrolling.
const DESKTOP_QUERY = "(min-width: 1280px)"

export function ScrollProvider({ children }: { children: ReactNode }) {
  // Whether Lenis is running is never rendered, so it lives in lib/lenis.ts, not in state.
  const started = useRef(false)

  useEffect(() => {
    // Scroll restoration is owned here, NOT by a pre-hydration <script> (never runs in the
    // App Router). The PageLoader covers the page, so a one-frame jump is never seen.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual"
    window.scrollTo(0, 0)

    // Coming back from the bfcache must also start at the top
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) window.scrollTo(0, 0)
    }
    window.addEventListener("pageshow", onPageShow)

    if (window.matchMedia(DESKTOP_QUERY).matches) {
      initLenis()
      started.current = true
    }

    return () => {
      window.removeEventListener("pageshow", onPageShow)
      if (started.current) destroyLenis()
      started.current = false
    }
  }, [])

  // Hand-written memoisation, kept on purpose: the scroll functions are effect dependencies in
  // PageShell, so the object must keep one identity for the whole session.
  const value = useMemo<ScrollContextValue>(() => {
    // Same two steps for top and for any Y: Lenis first, then the document.
    // The document write is ALWAYS done: Lenis skips a scrollTo to where it believes it
    // already is, so after ScrollTrigger.refresh() moved the document it would do nothing.
    const scrollToY = (y: number) => {
      getLenis()?.scrollTo(y, { immediate: true, force: true })
      window.scrollTo(0, y)
    }
    return {
      scrollToY,
      scrollToTop: () => scrollToY(0),
      scrollToElement: (element) => {
        const lenis = getLenis()
        if (lenis) {
          // Lenis ignores CSS scroll-padding, so apply the same gap by hand. The computed
          // value is in px, taken from --navbar-height (styles/theme.css).
          const gap = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
          lenis.scrollTo(element as HTMLElement, { offset: -gap })
        } else {
          // Native scrolling honours scroll-padding-top by itself
          element.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      },
      lockScroll: () => {
        getLenis()?.stop()
        // base.css: html[data-scroll-locked] { overflow: hidden }
        document.documentElement.setAttribute("data-scroll-locked", "")
      },
      unlockScroll: () => {
        document.documentElement.removeAttribute("data-scroll-locked")
        getLenis()?.start()
      },
    }
  }, [])

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
}
