"use client"

// The [data-anim="slide-in-image"] element (the photo of the lightbox) moves 48px sideways.
// Entering: it comes from the side the visitor is going towards (from the right when moving
// forward, from the left when moving back: direction 1 / -1; 0 = opening, same as forward), 0.3s.
// Leaving: it goes out the opposite side, 0.2s, before the next photo comes in.
import { gsap } from "@/lib/gsap"

export function initSlideInImage(root: HTMLElement, direction: number, reduced: boolean): () => void {
  const ctx = gsap.context(() => {
    const targets = root.querySelectorAll("[data-anim='slide-in-image']")
    if (reduced) {
      gsap.set(targets, { autoAlpha: 1 })
      return
    }
    gsap.fromTo(
      targets,
      { autoAlpha: 0, x: direction >= 0 ? 48 : -48 },
      { autoAlpha: 1, x: 0, duration: 0.3, ease: "power1.out", clearProps: "transform" },
    )
  }, root)
  return () => ctx.revert()
}

// Slides the current photo out, then calls onDone (which swaps in the next photo).
// Interruptible: the context is reverted by the caller's cleanup if another photo is asked for.
export function initSlideOutImage(
  root: HTMLElement,
  direction: number,
  reduced: boolean,
  onDone: () => void,
): () => void {
  const ctx = gsap.context(() => {
    const targets = root.querySelectorAll("[data-anim='slide-in-image']")
    if (reduced) {
      // delayedCall (not a direct call) so the parent's state update is not made inside an effect
      gsap.delayedCall(0, onDone)
      return
    }
    gsap.to(targets, {
      autoAlpha: 0,
      x: direction >= 0 ? -48 : 48,
      duration: 0.2,
      ease: "power1.in",
      onComplete: onDone,
    })
  }, root)
  return () => ctx.revert()
}
