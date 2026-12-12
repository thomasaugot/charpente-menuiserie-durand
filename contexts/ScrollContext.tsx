"use client"

import { createContext, useEffect, useMemo, useRef, type ReactNode } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { Lenis } from "@/lib/lenis"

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
  // Freezes scroll INPUT while the page changes (06-TRANSITIONS, "Landing at the top", rule 3).
  // Releases itself: see the function below. Called by PageShell on every navigation.
  freezeScroll: () => void
}

export const ScrollContext = createContext<ScrollContextValue | null>(null)

// Lenis (smooth wheel) only runs on desktop: touch devices keep native momentum scrolling.
const DESKTOP_QUERY = "(min-width: 1280px)"

export function ScrollProvider({ children }: { children: ReactNode }) {
  // The Lenis instance is never rendered (consumers only call the scroll functions below),
  // so it lives in a ref, never in state (05-ANIMATIONS, "Lenis"): no re-render of the tree.
  // null on phones and tablets, where Lenis does not run.
  const lenisRef = useRef<Lenis | null>(null)
  // Releases the freeze in progress (freezeScroll), or null when scroll is not frozen
  const releaseFreezeRef = useRef<(() => void) | null>(null)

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

    // The ticker callback and the refresh listener are named here so the cleanup can remove them
    let tick: ((time: number) => void) | null = null
    let onRefreshInit: (() => void) | null = null

    if (window.matchMedia(DESKTOP_QUERY).matches) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })
      lenisRef.current = lenis

      // Without this, Lenis and ScrollTrigger run on separate rAF loops and their scroll
      // positions drift apart, which strobes every scrubbed animation.
      lenis.on("scroll", ScrollTrigger.update)

      // Lenis is driven by GSAP's ticker so ScrollTrigger and Lenis share one clock
      tick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)

      // A pinned ScrollTrigger changes the document height: Lenis must re-read its limit.
      onRefreshInit = () => lenis.resize()
      ScrollTrigger.addEventListener("refreshInit", onRefreshInit)
    }

    return () => {
      window.removeEventListener("pageshow", onPageShow)
      // Both are required on unmount: remove the ticker callback AND destroy the instance
      if (tick) gsap.ticker.remove(tick)
      if (onRefreshInit) ScrollTrigger.removeEventListener("refreshInit", onRefreshInit)
      releaseFreezeRef.current?.()
      lenisRef.current?.destroy()
      lenisRef.current = null
    }
  }, [])

  // Hand-written memoisation, kept on purpose: the scroll functions are effect dependencies in
  // PageShell, so the object must keep one identity for the whole session.
  const value = useMemo<ScrollContextValue>(() => {
    // Same two steps for top and for any Y: Lenis first, then the document.
    // The document write is ALWAYS done: Lenis skips a scrollTo to where it believes it
    // already is, so after ScrollTrigger.refresh() moved the document it would do nothing.
    const scrollToY = (y: number) => {
      lenisRef.current?.scrollTo(y, { immediate: true, force: true })
      window.scrollTo(0, y)
    }
    return {
      scrollToY,
      scrollToTop: () => scrollToY(0),
      scrollToElement: (element) => {
        const lenis = lenisRef.current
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
        lenisRef.current?.stop()
        // base.css: html[data-scroll-locked] { overflow: hidden }
        document.documentElement.setAttribute("data-scroll-locked", "")
      },
      unlockScroll: () => {
        document.documentElement.removeAttribute("data-scroll-locked")
        lenisRef.current?.start()
      },
      // Lenis stopped + document overflow hidden, so a trackpad glide that outlives the page
      // change cannot drag the new page down. Released when:
      // - wheel input has been quiet for 200ms (the glide is over)
      // - a touchstart happens (momentum scrolling never fires touch events: it is deliberate)
      // - a wheel delta GROWS (a glide only decays) or is 40px+ (a mouse notch): deliberate scroll
      // - 1.2s have passed (failsafe)
      // Only the glide may hold it: counting every input as "glide" kept the new page locked
      // for seconds whenever the visitor started scrolling it.
      freezeScroll: () => {
        // Already frozen: release the old freeze, then start a fresh one
        releaseFreezeRef.current?.()

        const root = document.documentElement
        // Its own attribute (base.css), so releasing never unlocks a modal opened meanwhile
        root.setAttribute("data-scroll-frozen", "")
        lenisRef.current?.stop()

        let lastDelta = 0
        let quietTimer = 0
        let failsafeTimer = 0

        const release = () => {
          window.clearTimeout(quietTimer)
          window.clearTimeout(failsafeTimer)
          window.removeEventListener("wheel", onWheel)
          window.removeEventListener("touchstart", release)
          root.removeAttribute("data-scroll-frozen")
          // A modal (menu, lightbox) may be open: it keeps Lenis stopped
          if (!root.hasAttribute("data-scroll-locked")) lenisRef.current?.start()
          releaseFreezeRef.current = null
        }

        const onWheel = (event: WheelEvent) => {
          const delta = Math.abs(event.deltaY)
          if (delta >= 40 || (lastDelta > 0 && delta > lastDelta)) {
            release()
            return
          }
          lastDelta = delta
          // Still gliding: wait for 200ms of silence
          window.clearTimeout(quietTimer)
          quietTimer = window.setTimeout(release, 200)
        }

        window.addEventListener("wheel", onWheel, { passive: true })
        window.addEventListener("touchstart", release, { passive: true })
        quietTimer = window.setTimeout(release, 200)
        failsafeTimer = window.setTimeout(release, 1200)
        releaseFreezeRef.current = release
      },
    }
  }, [])

  return <ScrollContext.Provider value={value}>{children}</ScrollContext.Provider>
}
