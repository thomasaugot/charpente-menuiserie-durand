"use client"

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useLoaderGone } from "@/hooks/useAppReady"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { usePageReady } from "@/hooks/usePageReady"
import { usePageTransition } from "@/hooks/usePageTransition"
import { useScroll } from "@/hooks/useScroll"
import { ENTER_OFFSET_Y, enterPage, revealPage } from "@/utils/animations/page-transitions"

// Owns everything that happens to the page content when it appears:
// - the <main> landmark (the ONE <main> of the site) and its entrance animation
// - scroll: reset to the top on every navigation, restore on back/forward, and scroll to
//   the section for #hash links (arriving on /#contact lands on the contact section)
// - boot signal (usePageReady), called here once for the whole site
// The Navbar and Footer are SIBLINGS of this component, never inside it: a transform on
// an ancestor would break their position:fixed.
export function PageShell({ children }: { children: ReactNode }) {
  usePageReady()

  const pathname = usePathname()
  const loaderGone = useLoaderGone()
  const { preference } = useMotionPreference()
  const { registerRef, resetTransition, isPopRef, getSavedScroll } = usePageTransition()
  const { scrollToTop, scrollToY, scrollToElement } = useScroll()

  const mainRef = useRef<HTMLElement>(null)
  const isFirstRender = useRef(true)

  // Lets TransitionContext fade this element out when a link is clicked
  useLayoutEffect(() => {
    registerRef(mainRef.current)
    return () => registerRef(null)
  }, [registerRef])

  // Pre-paint, on every navigation (NOT the first load): hide the new page where the
  // enter animation will start from, and put the document back at the top.
  useLayoutEffect(() => {
    const main = mainRef.current
    if (!main) return
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    // A cached page can land inside the exit fade: stop it before snapping
    gsap.killTweensOf(main)
    gsap.set(main, { autoAlpha: 0, y: ENTER_OFFSET_Y })
    // ScrollTrigger remembers the PREVIOUS page's scroll position: forget it
    ScrollTrigger.clearScrollMemory("manual")
    scrollToTop()
  }, [pathname, scrollToTop])

  // Entrance. Keyed on pathname (re-plays on every navigation) and on loaderGone
  // (first load: wait until the PageLoader has left instead of playing under it).
  useEffect(() => {
    const main = mainRef.current
    if (!main || !loaderGone) return

    // Runs once the page is in place: where should the scroll end up?
    const settleScroll = () => {
      resetTransition()
      ScrollTrigger.clearScrollMemory("manual")
      ScrollTrigger.refresh()

      // Back/forward: land where the visitor was
      if (isPopRef.current) {
        isPopRef.current = false
        const saved = getSavedScroll(pathname)
        if (saved === null) scrollToTop()
        else scrollToY(saved)
        return
      }

      // #hash link (/#contact): scroll to that section, as the site always did
      const hash = window.location.hash
      if (hash.length > 1) {
        let target: HTMLElement | null = null
        try {
          target = document.getElementById(decodeURIComponent(hash.slice(1)))
        } catch {
          // Malformed %-encoding in the hash: treat as no hash
        }
        if (target) {
          requestAnimationFrame(() => scrollToElement(target))
          return
        }
      }

      // Plain link: always open at the top, re-asserted in case focus moved the page
      scrollToTop()
    }

    if (preference === "reduced") {
      revealPage(main)
      settleScroll()
    } else {
      enterPage(main, settleScroll)
    }

    return () => {
      gsap.killTweensOf(main)
    }
  }, [
    pathname,
    loaderGone,
    preference,
    resetTransition,
    isPopRef,
    getSavedScroll,
    scrollToTop,
    scrollToY,
    scrollToElement,
  ])

  return (
    // Ships invisible: the loader covers it, then the entrance reveals it with autoAlpha.
    // tabIndex -1 lets the skip link focus it; outline-none stops the browser focus box.
    <main id="main-content" ref={mainRef} tabIndex={-1} className="invisible outline-none">
      {children}
    </main>
  )
}
