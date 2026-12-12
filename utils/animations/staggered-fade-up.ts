"use client"

// Fades the [data-anim="stagger-item"] elements of a component in one after the other,
// each lifting 24px (0.6s, 0.18s between two). Used by the home hero.
// `reduced`: the visitor asked for no motion, so the elements are only revealed.
import { gsap } from "@/lib/gsap"

export function initStaggeredFadeUp(root: HTMLElement, reduced: boolean): () => void {
  const ctx = gsap.context(() => {
    const targets = root.querySelectorAll("[data-anim='stagger-item']")
    if (reduced) {
      gsap.set(targets, { autoAlpha: 1 })
      return
    }
    gsap.fromTo(
      targets,
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.18, ease: "power2.out", clearProps: "transform" },
    )
  }, root)
  return () => ctx.revert()
}
