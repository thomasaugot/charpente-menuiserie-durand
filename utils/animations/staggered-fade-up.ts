"use client"

// Fades the [data-anim="stagger-item"] elements of a component in one after the other,
// each lifting 20 pixels (0.8s, 0.1s between two).
// Reduced motion (system setting or the site's own toggle): the elements are only revealed.
import { gsap } from "@/lib/gsap"

// Seconds the delayed version waits: the photo reveal of the same block leads, the text follows
const DELAY_AFTER_IMAGE = 0.25

// Starts at once
export function initStaggeredFadeUp(reducedByUser: boolean): () => void {
  return fadeUpOneAfterTheOther(reducedByUser, 0)
}

// Starts 0.25s later, so an image revealed in the same block is seen first (home hero)
export function initStaggeredFadeUpDelayed(reducedByUser: boolean): () => void {
  return fadeUpOneAfterTheOther(reducedByUser, DELAY_AFTER_IMAGE)
}

// The shared fade: both inits above are this one with their own delay
function fadeUpOneAfterTheOther(reducedByUser: boolean, delay: number): () => void {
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
      const targets = document.querySelectorAll("[data-anim='stagger-item']")
      if (reducedByUser || reducedBySystem) {
        gsap.set(targets, { autoAlpha: 1 })
        return
      }
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1, delay, ease: "power3.out", clearProps: "transform" },
      )
    },
  )
  return () => mm.revert()
}
