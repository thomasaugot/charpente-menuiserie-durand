"use client"

// Fades the [data-anim="fade-up"] elements of a component in while lifting them 16px.
// Same entrance the legal pages had with Framer Motion (0.35s, easeOut).
// `reduced`: the visitor asked for no motion, so the elements are only revealed.
import { gsap } from "@/lib/gsap"

export function initFadeUpReveal(root: HTMLElement, reduced: boolean): () => void {
  const ctx = gsap.context(() => {
    const targets = root.querySelectorAll("[data-anim='fade-up']")
    if (reduced) {
      gsap.set(targets, { autoAlpha: 1 })
      return
    }
    gsap.fromTo(
      targets,
      { autoAlpha: 0, y: 16 },
      { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform" },
    )
  }, root)
  return () => ctx.revert()
}
