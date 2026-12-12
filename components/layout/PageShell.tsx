"use client"

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { ScrollTrigger } from "@/lib/gsap"
import { useLoaderGone } from "@/hooks/useAppReady"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { usePageReady } from "@/hooks/usePageReady"
import { usePageTransition } from "@/hooks/usePageTransition"
import { useScroll } from "@/hooks/useScroll"
import { enterPage, hidePageForEntrance } from "@/utils/animations/page-transitions"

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
  const { resetTransition, isPopRef, getSavedScroll } = usePageTransition()
  const { scrollToTop, scrollToY, scrollToElement, freezeScroll } = useScroll()

  // A flag, not an element: true until the first entrance has played (06-TRANSITIONS)
  const isFirstRender = useRef(true)

  // Pre-paint, on every navigation (NOT the first load): hide the new page where the
  // enter animation will start from, and put the document back at the top.
  useLayoutEffect(() => {
    // First load: no snap, the PageLoader and the entrance effect below handle it
    if (isFirstRender.current) return
    // Stops the exit fade if a cached page landed inside it, and hides the new page where
    // the enter animation starts from (utils/animations/page-transitions.ts)
    hidePageForEntrance()
    // ScrollTrigger remembers the PREVIOUS page's scroll position: forget it
    ScrollTrigger.clearScrollMemory("manual")
    // A trackpad glide outlives the page change: hold scroll input until it is over
    freezeScroll()
    scrollToTop()
  }, [pathname, scrollToTop, freezeScroll])

  // Entrance. Keyed on pathname (re-plays on every navigation) and on loaderGone
  // (first load: wait until the PageLoader has left instead of playing under it).
  useEffect(() => {
    if (!loaderGone) return

    // Runs once the page is in place: where should the scroll end up?
    const settleScroll = () => {
      resetTransition()
      ScrollTrigger.clearScrollMemory("manual")
      ScrollTrigger.refresh()
      // The first entrance is done: from now on every pathname change is a navigation to snap
      isFirstRender.current = false

      // Back/forward: land where the visitor was
      if (isPopRef.current) {
        isPopRef.current = false
        const saved = getSavedScroll()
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

    // enterPage handles reduced motion itself (reveals without movement) and returns its own
    // cleanup, which runs on the way out.
    return enterPage(preference === "reduced", settleScroll)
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
    // data-anim="page": the page transitions find it by this (never a ref, 05-ANIMATIONS).
    // tabIndex -1 lets the skip link focus it; outline-none stops the browser focus box.
    <main id="main-content" data-anim="page" tabIndex={-1} className="invisible outline-none">
      {children}
    </main>
  )
}
