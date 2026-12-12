"use client"

// Page change = a short crossfade of the page content (no curtain, see 06-TRANSITIONS.md):
// exit 180ms (fade + lift), enter 320ms (drift up into place).
// `will-change` is set only for the duration of a tween and cleared after, because a
// permanent will-change/transform on an ancestor breaks position:fixed (the navbar).
// The page is the <main data-anim="page"> of PageShell, found by data-anim (05-ANIMATIONS:
// never a ref handed to GSAP).
import { gsap, ScrollTrigger } from "@/lib/gsap"

// Offset the new page starts from before it drifts into place
const ENTER_OFFSET_Y = 28

// The page element (PageShell's <main>)
function findPage(): HTMLElement | null {
  return document.querySelector<HTMLElement>("[data-anim='page']")
}

// Pre-paint, on a navigation: stops a running exit fade (a cached page can land inside it)
// and puts the new page where the enter animation starts from.
export function hidePageForEntrance(): void {
  const el = findPage()
  if (!el) return
  gsap.killTweensOf(el)
  gsap.set(el, { opacity: 0, y: ENTER_OFFSET_Y })
}

// Fades the current page out. Resolves on complete AND on interrupt: a cached page can
// land inside the 180ms fade and PageShell then kills this tween before snapping.
export function exitPage(): Promise<void> {
  return new Promise((resolve) => {
    const el = findPage()
    if (!el) {
      resolve()
      return
    }
    gsap.killTweensOf(el, "y")
    gsap.to(el, {
      opacity: 0,
      y: -6,
      duration: 0.18,
      ease: "power2.in",
      onStart: () => {
        el.style.willChange = "opacity, transform"
      },
      onComplete: () => resolve(),
      onInterrupt: () => resolve(),
    })
  })
}

// Brings the new page in. `onComplete` runs after the tween and the transform cleanup.
// Reduced motion (system setting or the site's own toggle): the page is only revealed, with no
// movement. Builds its tween in a gsap.matchMedia() and RETURNS ITS OWN CLEANUP.
export function enterPage(reducedByUser: boolean, onComplete?: () => void): () => void {
  const mm = gsap.matchMedia()
  // Two complementary conditions: matchMedia only runs the setup while one of them matches,
  // so exactly one always does, and the setup re-runs if the system setting changes.
  mm.add(
    {
      motionAllowed: "(prefers-reduced-motion: no-preference)",
      reducedBySystem: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { reducedBySystem } = context.conditions ?? {}
      const el = findPage()
      if (!el) return
      gsap.killTweensOf(el)
      if (reducedByUser || reducedBySystem) {
        gsap.set(el, { autoAlpha: 1, y: 0 })
        gsap.set(el, { clearProps: "transform,willChange" })
        onComplete?.()
        return
      }
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: ENTER_OFFSET_Y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.32,
          ease: "power3.out",
          onStart: () => {
            el.style.willChange = "opacity, transform"
          },
          onComplete: () => {
            // GSAP leaves transform: a zero translateY, which creates a stacking context and
            // would break position:fixed descendants. Name the properties, never "all".
            gsap.set(el, { clearProps: "transform,willChange" })
            onComplete?.()
          },
        },
      )
    },
  )
  return () => mm.revert()
}

// Kills every tween and ScrollTrigger living inside the page that is leaving.
export function killAllAnimations(): void {
  const el = findPage()
  if (!el) return
  // "y": only the transforms are killed (06-TRANSITIONS, page-transitions.ts)
  gsap.killTweensOf(el.querySelectorAll("*"), "y")
  ScrollTrigger.getAll().forEach((trigger) => {
    const triggerElement = trigger.trigger
    if (triggerElement && el.contains(triggerElement)) trigger.kill()
  })
}
