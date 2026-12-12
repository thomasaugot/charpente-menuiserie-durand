"use client"

// The photo viewer's own choreography, played inside its <dialog> (found by id, never a ref):
// - open: the charcoal ground fades in, then the photo is uncovered from a slightly inset
//   frame while it settles from a small zoom (like a print laid on the table), and the bars
//   (title, counter, buttons, thumbnails) rise in one after the other.
// - close: the photo sinks back a little and fades with the bars, then the ground fades out,
//   and only then onDone closes the dialog for real.
// - photo change: the new photo slides in a few dozen px from the side the visitor is going.
// Targets: [data-anim="lightbox-photo"] and [data-anim="lightbox-chrome"] inside the dialog.
// Reduced motion (system or the site toggle): everything appears / closes at once.
// Every function returns its own cleanup, which KILLS its tweens (no revert: a closing
// animation must start from what is on screen).
import { gsap } from "@/lib/gsap"

const MOTION_CONDITIONS = {
  motionAllowed: "(prefers-reduced-motion: no-preference)",
  reducedBySystem: "(prefers-reduced-motion: reduce)",
}

// Elements of the viewer, read from the dialog each time (the content may have re-rendered)
function parts(dialog: HTMLElement) {
  return {
    photo: dialog.querySelector<HTMLElement>("[data-anim='lightbox-photo']"),
    chrome: dialog.querySelectorAll<HTMLElement>("[data-anim='lightbox-chrome']"),
  }
}

// Open (about 0.8s in all, the photo is readable after 0.3s)
export function revealLightboxIn(dialogId: string, reducedByUser: boolean): () => void {
  const dialog = document.getElementById(dialogId)
  const mm = gsap.matchMedia()
  mm.add(MOTION_CONDITIONS, (context) => {
    if (!dialog) return
    const { photo, chrome } = parts(dialog)
    const { reducedBySystem } = context.conditions ?? {}
    gsap.killTweensOf([dialog, photo, ...chrome])
    if (reducedByUser || reducedBySystem) {
      gsap.set([dialog, photo, ...chrome], { autoAlpha: 1, y: 0, scale: 1, clipPath: "inset(0% 0% 0% 0%)" })
      return
    }
    const tl = gsap.timeline()
    tl.to(dialog, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" })
    if (photo) {
      tl.fromTo(
        photo,
        { autoAlpha: 0, scale: 1.06, x: 0, y: 0, clipPath: "inset(6% 6% 6% 6%)" },
        { autoAlpha: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "power3.out" },
        0.1,
      )
    }
    if (chrome.length) {
      tl.fromTo(
        chrome,
        // visibility on at once (only the opacity animates): the close button must be focusable
        // from the first frame, when the dialog moves the keyboard focus onto it
        { opacity: 0, visibility: "visible", y: 14 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", stagger: 0.07 },
        0.25,
      )
    }
  })
  return () => mm.kill()
}

// Close (about 0.45s), then onDone
export function revealLightboxOut(dialogId: string, reducedByUser: boolean, onDone: () => void): () => void {
  const dialog = document.getElementById(dialogId)
  const mm = gsap.matchMedia()
  mm.add(MOTION_CONDITIONS, (context) => {
    if (!dialog) {
      onDone()
      return
    }
    const { photo, chrome } = parts(dialog)
    const { reducedBySystem } = context.conditions ?? {}
    gsap.killTweensOf([dialog, photo, ...chrome])
    if (reducedByUser || reducedBySystem) {
      onDone()
      return
    }
    const tl = gsap.timeline({ onComplete: onDone })
    if (photo) tl.to(photo, { autoAlpha: 0, scale: 0.95, y: 16, duration: 0.28, ease: "power2.in" }, 0)
    if (chrome.length) tl.to(chrome, { autoAlpha: 0, duration: 0.2, ease: "power1.in" }, 0)
    tl.to(dialog, { autoAlpha: 0, duration: 0.22, ease: "power1.in" }, 0.2)
  })
  return () => mm.kill()
}

// Photo change: slide in from the side the visitor is going (1 forward, -1 back)
export function slideLightboxPhoto(dialogId: string, direction: number, reducedByUser: boolean): () => void {
  const dialog = document.getElementById(dialogId)
  const mm = gsap.matchMedia()
  mm.add(MOTION_CONDITIONS, (context) => {
    const photo = dialog ? parts(dialog).photo : null
    const { reducedBySystem } = context.conditions ?? {}
    if (!photo || direction === 0 || reducedByUser || reducedBySystem) return
    gsap.killTweensOf(photo)
    gsap.fromTo(
      photo,
      { autoAlpha: 0, x: direction * 48, scale: 1, clipPath: "inset(0% 0% 0% 0%)" },
      { autoAlpha: 1, x: 0, duration: 0.4, ease: "power3.out" },
    )
  })
  return () => mm.kill()
}
