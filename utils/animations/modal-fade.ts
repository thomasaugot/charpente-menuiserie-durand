"use client"

// Open and close of a modal <dialog> (mobile menu, photo lightbox). The whole dialog,
// backdrop included, fades; on close it is only closed for real once the fade is over.
// Both are interruptible: a new call kills the running tween and goes on from where it is.
import { gsap } from "@/lib/gsap"

// Fade in (0.22s). `reduced` = the visitor asked for no motion: appear at once.
export function fadeModalIn(dialog: HTMLDialogElement, reduced: boolean): void {
  gsap.killTweensOf(dialog)
  if (reduced) {
    gsap.set(dialog, { autoAlpha: 1, y: 0 })
    return
  }
  gsap.to(dialog, { autoAlpha: 1, y: 0, duration: 0.22, ease: "power1.out" })
}

// Fade out (0.22s), optionally drifting `offsetY` px, then calls onDone (which closes the dialog).
export function fadeModalOut(dialog: HTMLDialogElement, reduced: boolean, offsetY: number, onDone: () => void): void {
  gsap.killTweensOf(dialog)
  if (reduced) {
    onDone()
    return
  }
  gsap.to(dialog, { autoAlpha: 0, y: offsetY, duration: 0.22, ease: "power1.in", onComplete: onDone })
}

// Called right before showModal() on a freshly opened dialog: starts it hidden so the
// first painted frame is already transparent (no flash).
export function hideModalForOpening(dialog: HTMLDialogElement, reduced: boolean): void {
  gsap.killTweensOf(dialog)
  if (!reduced) gsap.set(dialog, { autoAlpha: 0 })
}
