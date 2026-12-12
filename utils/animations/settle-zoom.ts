"use client"

// The [data-anim="settle-zoom"] element appears slightly zoomed in (1.12) and settles to its
// normal size over 1.8s: the photo inside a frame that is being revealed.
// Reduced motion (system setting or the site's own toggle): the element is only revealed.
import { gsap } from "@/lib/gsap"

export function initSettleZoom(reducedByUser: boolean): () => void {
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
    const targets = document.querySelectorAll("[data-anim='settle-zoom']")
    if (reducedByUser || reducedBySystem) {
      gsap.set(targets, { autoAlpha: 1 })
      return
    }
    gsap.fromTo(
      targets,
      { autoAlpha: 1, scale: 1.12 },
      { scale: 1, duration: 1.8, ease: "power3.out", clearProps: "transform" },
    )
  })
  return () => mm.revert()
}
