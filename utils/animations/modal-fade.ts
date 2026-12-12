"use client"

// Open and close of a modal <dialog> (mobile menu, photo lightbox). The whole dialog,
// backdrop included, fades; on close it is only closed for real once the fade is over.
// Both are interruptible: the caller runs the returned cleanup (and starts the other fade),
// and the new tween goes on from where the dialog is.
// Reduced motion (system setting or the site's own toggle): no movement, the dialog just
// appears / is closed at once.
// The dialog is found by its id in the document (05-ANIMATIONS: never a ref handed to GSAP).
// Every init builds its tweens in a gsap.matchMedia() and RETURNS ITS OWN CLEANUP. The cleanup
// KILLS the tweens (it does not revert): reverting would snap the dialog back to its
// pre-fade look, and the closing fade must start from the dialog as it is on screen.
import { gsap } from "@/lib/gsap"

// Two complementary conditions: matchMedia only runs the setup while one of them matches,
// so exactly one always does, and the setup re-runs if the system setting changes.
const MOTION_CONDITIONS = {
  motionAllowed: "(prefers-reduced-motion: no-preference)",
  reducedBySystem: "(prefers-reduced-motion: reduce)",
}

// Fade in (0.22s).
export function fadeModalIn(dialogId: string, reducedByUser: boolean): () => void {
  const dialog = document.getElementById(dialogId)
  const mm = gsap.matchMedia()
  mm.add(MOTION_CONDITIONS, (context) => {
    if (!dialog) return
    const { reducedBySystem } = context.conditions ?? {}
    gsap.killTweensOf(dialog)
    if (reducedByUser || reducedBySystem) {
      gsap.set(dialog, { autoAlpha: 1, y: 0 })
      return
    }
    gsap.to(dialog, { autoAlpha: 1, y: 0, duration: 0.22, ease: "power3.out" })
  })
  return () => mm.kill()
}

// Fade out (0.22s), optionally drifting `offsetY` px, then calls onDone (which closes the dialog).
export function fadeModalOut(
  dialogId: string,
  reducedByUser: boolean,
  offsetY: number,
  onDone: () => void,
): () => void {
  const dialog = document.getElementById(dialogId)
  const mm = gsap.matchMedia()
  mm.add(MOTION_CONDITIONS, (context) => {
    if (!dialog) {
      onDone()
      return
    }
    const { reducedBySystem } = context.conditions ?? {}
    gsap.killTweensOf(dialog)
    if (reducedByUser || reducedBySystem) {
      onDone()
      return
    }
    gsap.to(dialog, { autoAlpha: 0, y: offsetY, duration: 0.22, ease: "power2.in", onComplete: onDone })
  })
  return () => mm.kill()
}

// Called right before showModal() on a freshly opened dialog: starts it hidden so the
// first painted frame is already transparent (no flash). A single gsap.set, no tween to clean up.
export function hideModalForOpening(dialogId: string, reducedByUser: boolean): void {
  const dialog = document.getElementById(dialogId)
  if (!dialog) return
  gsap.killTweensOf(dialog)
  if (!reducedByUser) gsap.set(dialog, { autoAlpha: 0 })
}
