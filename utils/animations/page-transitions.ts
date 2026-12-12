"use client"

// Page change = a short crossfade of the page content (no curtain, see 06-TRANSITIONS.md):
// exit 180ms (fade + lift), enter 320ms (drift up into place).
// `will-change` is set only for the duration of a tween and cleared after, because a
// permanent will-change/transform on an ancestor breaks position:fixed (the navbar).
import { gsap, ScrollTrigger } from "@/lib/gsap"

// Offset the new page starts from before it drifts into place
export const ENTER_OFFSET_Y = 28

// Fades the current page out. Resolves on complete AND on interrupt: a cached page can
// land inside the 180ms fade and PageShell then kills this tween before snapping.
export function exitPage(el: HTMLElement): Promise<void> {
  return new Promise((resolve) => {
    gsap.killTweensOf(el, "y")
    gsap.to(el, {
      autoAlpha: 0,
      y: -6,
      duration: 0.18,
      ease: "power2.in",
      onStart: () => {
        el.style.willChange = "opacity, transform"
      },
      onComplete: () => resolve(),
      onInterrupt: () => resolve(),
    })
  })
}

// Brings the new page in. `onComplete` runs after the tween and the transform cleanup.
export function enterPage(el: HTMLElement, onComplete?: () => void): Promise<void> {
  return new Promise((resolve) => {
    gsap.killTweensOf(el)
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: ENTER_OFFSET_Y },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.32,
        ease: "power3.out",
        onStart: () => {
          el.style.willChange = "opacity, transform"
        },
        onComplete: () => {
          // GSAP leaves transform: translateY(0px), which creates a stacking context and
          // would break position:fixed descendants. Name the properties, never "all".
          gsap.set(el, { clearProps: "transform,willChange" })
          onComplete?.()
          resolve()
        },
      },
    )
  })
}

// Same as enterPage but instant: reveals the page without any movement (reduced motion).
export function revealPage(el: HTMLElement): void {
  gsap.killTweensOf(el)
  gsap.set(el, { autoAlpha: 1, y: 0 })
  gsap.set(el, { clearProps: "transform,willChange" })
}

// Kills every tween and ScrollTrigger living inside the page that is leaving.
export function killAllAnimations(el: HTMLElement | null): void {
  if (!el) return
  gsap.killTweensOf(el.querySelectorAll("*"))
  ScrollTrigger.getAll().forEach((trigger) => {
    const triggerElement = trigger.trigger
    if (triggerElement && el.contains(triggerElement)) trigger.kill()
  })
}
