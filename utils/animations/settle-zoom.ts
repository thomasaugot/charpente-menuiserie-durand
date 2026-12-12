"use client"

// The [data-anim="settle-zoom"] element appears slightly zoomed in (1.12) and settles to its
// normal size over 1.6s: the subtle entrance of the hero background photo.
import { gsap } from "@/lib/gsap"

export function initSettleZoom(root: HTMLElement, reduced: boolean): () => void {
  const ctx = gsap.context(() => {
    const targets = root.querySelectorAll("[data-anim='settle-zoom']")
    if (reduced) {
      gsap.set(targets, { autoAlpha: 1 })
      return
    }
    gsap.fromTo(
      targets,
      { autoAlpha: 1, scale: 1.12 },
      { scale: 1, duration: 1.6, ease: "power4.out", clearProps: "transform" },
    )
  }, root)
  return () => ctx.revert()
}
