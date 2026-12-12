"use client"

// Two blocks slide in from the sides (0.5s): [data-anim="slide-in-left"] travels 20px from the
// left, [data-anim="slide-in-right"] travels 20px from the right, 0.1s later.
// Used by the service page hero (text on the left, photos on the right).
import { gsap } from "@/lib/gsap"

export function initSlideInSides(root: HTMLElement, reduced: boolean): () => void {
  const ctx = gsap.context(() => {
    const left = root.querySelectorAll("[data-anim='slide-in-left']")
    const right = root.querySelectorAll("[data-anim='slide-in-right']")
    if (reduced) {
      gsap.set([left, right], { autoAlpha: 1 })
      return
    }
    gsap.fromTo(
      left,
      { autoAlpha: 0, x: -20 },
      { autoAlpha: 1, x: 0, duration: 0.5, ease: "power2.out", clearProps: "transform" },
    )
    gsap.fromTo(
      right,
      { autoAlpha: 0, x: 20 },
      { autoAlpha: 1, x: 0, duration: 0.5, delay: 0.1, ease: "power2.out", clearProps: "transform" },
    )
  }, root)
  return () => ctx.revert()
}
