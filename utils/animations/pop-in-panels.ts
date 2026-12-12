"use client"

// The [data-anim="pop-panel"] photos pop in with a small spring: scale up from 0.78, lifting
// from 14px above or below (alternating), one after the other (0.08s apart).
// Re-run every time the photos change (home services showcase). The photos leaving do the
// reverse first: initPopOutPanels, 0.2s, then the next ones pop in.
import { gsap } from "@/lib/gsap"

export function initPopInPanels(root: HTMLElement, reduced: boolean): () => void {
  const ctx = gsap.context(() => {
    const targets = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-anim='pop-panel']"))
    if (reduced) {
      gsap.set(targets, { autoAlpha: 1 })
      return
    }
    targets.forEach((target, index) => {
      gsap.fromTo(
        target,
        { autoAlpha: 0, scale: 0.78, y: index % 2 === 0 ? 14 : -14 },
        {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 0.5,
          delay: index * 0.08,
          ease: "back.out(1.7)",
          clearProps: "transform",
        },
      )
    })
  }, root)
  return () => ctx.revert()
}

// The current photos shrink to 0.88 and drift 8px (up for the 1st and 3rd, down for the 2nd)
// while fading out, 0.2s, then onDone swaps in the next service's photos.
// Interruptible: the caller's cleanup reverts it if another service is hovered meanwhile.
export function initPopOutPanels(root: HTMLElement, reduced: boolean, onDone: () => void): () => void {
  const ctx = gsap.context(() => {
    const targets = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-anim='pop-panel']"))
    if (reduced) {
      // delayedCall (not a direct call) so the parent's state update is not made inside an effect
      gsap.delayedCall(0, onDone)
      return
    }
    targets.forEach((target, index) => {
      gsap.to(target, {
        autoAlpha: 0,
        scale: 0.88,
        y: index % 2 === 0 ? -8 : 8,
        duration: 0.2,
        ease: "power1.in",
        // One callback is enough: all three tweens last the same time
        onComplete: index === 0 ? onDone : undefined,
      })
    })
  }, root)
  return () => ctx.revert()
}
