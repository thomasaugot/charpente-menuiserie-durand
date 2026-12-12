"use client"

// Fades the [data-anim="delayed-fade-in"] elements in after a pause (1.1s, then 0.6s).
// Used by the "Découvrir" scroll indicator of the home hero.
import { gsap } from "@/lib/gsap"

export function initDelayedFadeIn(root: HTMLElement, reduced: boolean): () => void {
  const ctx = gsap.context(() => {
    const targets = root.querySelectorAll("[data-anim='delayed-fade-in']")
    if (reduced) {
      gsap.set(targets, { autoAlpha: 1 })
      return
    }
    gsap.fromTo(targets, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, delay: 1.1, ease: "power1.out" })
  }, root)
  return () => ctx.revert()
}
