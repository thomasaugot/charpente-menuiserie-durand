"use client"

// Two blocks slide in from the sides (0.5s): [data-anim="slide-in-left"] travels 20 pixels from the
// left, [data-anim="slide-in-right"] travels 20 pixels from the right, 0.1s later.
// Used by the service page hero (text on the left, photos on the right).
// Reduced motion (system setting or the site's own toggle): the blocks are only revealed.
import { gsap } from "@/lib/gsap"

export function initSlideInSides(reducedByUser: boolean): () => void {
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
      const left = document.querySelectorAll("[data-anim='slide-in-left']")
      const right = document.querySelectorAll("[data-anim='slide-in-right']")
      if (reducedByUser || reducedBySystem) {
        gsap.set([left, right], { autoAlpha: 1 })
        return
      }
      gsap.fromTo(
        left,
        { autoAlpha: 0, x: -20 },
        { autoAlpha: 1, x: 0, duration: 0.5, ease: "power3.out", clearProps: "transform" },
      )
      gsap.fromTo(
        right,
        { autoAlpha: 0, x: 20 },
        { autoAlpha: 1, x: 0, duration: 0.5, delay: 0.1, ease: "power3.out", clearProps: "transform" },
      )
    },
  )
  return () => mm.revert()
}
