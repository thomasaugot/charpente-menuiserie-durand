"use client"

// Animations of the initial PageLoader: the logo drifts in over three pulsing dots, and
// the whole overlay fades out when the app is ready. Targets are found with data-anim.
import { gsap } from "@/lib/gsap"

function q<T extends Element>(root: HTMLElement, name: string): T[] {
  return Array.from(root.querySelectorAll<T>(`[data-anim="${name}"]`))
}

// Plays on mount: reveals the content and starts the dots pulsing.
// `reduced` = the visitor asked for no motion: just reveal, nothing moves.
// Called from inside useGSAP() in PageLoader, which owns the gsap.context and reverts
// every tween created here, so this function needs no cleanup of its own.
export function initLoader(root: HTMLElement, reduced: boolean): void {
  const content = q(root, "loader-content")
  const dots = q(root, "loader-dot")

  if (reduced) {
    gsap.set(content, { autoAlpha: 1 })
    return
  }

  gsap.fromTo(
    content,
    { autoAlpha: 0, y: 8 },
    { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" },
  )
  // Each dot breathes between 25% and 100% opacity, offset by 0.2s from its neighbour
  gsap.fromTo(
    dots,
    { opacity: 0.25 },
    { opacity: 1, duration: 0.5, ease: "sine.inOut", repeat: -1, yoyo: true, stagger: 0.2 },
  )
}

// Fades the whole overlay out, then calls onComplete (which unmounts it).
export function exitLoader(root: HTMLElement, reduced: boolean, onComplete: () => void): void {
  gsap.killTweensOf(q(root, "loader-dot"))
  gsap.to(root, {
    autoAlpha: 0,
    duration: reduced ? 0.01 : 0.45,
    ease: "power2.out",
    onComplete,
  })
}
