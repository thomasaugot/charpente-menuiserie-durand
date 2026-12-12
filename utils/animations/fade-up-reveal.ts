"use client"

// Fades the [data-anim="fade-up"] elements of a component in while lifting them 16 pixels (0.35s).
// Reduced motion (system setting or the site's own toggle): the elements are only revealed.
import { gsap } from "@/lib/gsap"

export function initFadeUpReveal(reducedByUser: boolean): () => void {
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
      const targets = document.querySelectorAll("[data-anim='fade-up']")
      if (reducedByUser || reducedBySystem) {
        gsap.set(targets, { autoAlpha: 1 })
        return
      }
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.35, ease: "power3.out", clearProps: "transform" },
      )
    },
  )
  return () => mm.revert()
}
