"use client"

// Reveals elements as they scroll into view: fade + travel back from an offset. Plays once.
// Elements entering the screen together are staggered. One exported init per behaviour, so
// components pass the init directly. Each init has ITS OWN data-anim name and finds its targets
// in the document (no ref, 05-ANIMATIONS), so two sections of one page never share targets.
// Reduced motion (system setting or the site's own toggle): the elements are only revealed.
import { gsap, ScrollTrigger } from "@/lib/gsap"
import type { ScrollRevealOptions } from "@/types/motion"

// [data-anim="scroll-reveal"]: rises 16 pixels, 0.4s, 0.05s between two elements (testimonials, other services)
export function initScrollReveal(reducedByUser: boolean): () => void {
  return revealOnScroll("scroll-reveal", reducedByUser, { y: 16, duration: 0.4, stagger: 0.05 })
}

// [data-anim="scroll-reveal-left"]: comes from 16 pixels on the left, 0.35s, 0.04s between two rows (home services list)
export function initScrollRevealFromLeft(reducedByUser: boolean): () => void {
  return revealOnScroll("scroll-reveal-left", reducedByUser, { x: -16, duration: 0.35, stagger: 0.04 })
}

// [data-anim="scroll-reveal-quick"]: short rise of 10 pixels, 0.3s, 0.04s between two elements (photo grid)
export function initScrollRevealQuick(reducedByUser: boolean): () => void {
  return revealOnScroll("scroll-reveal-quick", reducedByUser, { y: 10, duration: 0.3, stagger: 0.04 })
}

// [data-anim="scroll-reveal-columns"]: rises 20 pixels, 0.5s, 0.15s apart (footer columns)
export function initScrollRevealColumns(reducedByUser: boolean): () => void {
  return revealOnScroll("scroll-reveal-columns", reducedByUser, { y: 20, duration: 0.5, stagger: 0.15 })
}

// The shared reveal: every init above is this one with its own offset and timing
function revealOnScroll(animName: string, reducedByUser: boolean, options: ScrollRevealOptions): () => void {
  const { x = 0, y = 0, duration = 0.4, stagger = 0.05 } = options
  const mm = gsap.matchMedia()
  // Two complementary conditions: matchMedia only runs the setup while one of them matches,
  // so exactly one always does, and the setup re-runs if the system setting changes.
  mm.add(
    {
      motionAllowed: "(prefers-reduced-motion: no-preference)",
      reducedBySystem: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { reducedBySystem } = context.conditions ?? {}
      const targets = gsap.utils.toArray<HTMLElement>(document.querySelectorAll(`[data-anim='${animName}']`))
      if (targets.length === 0) return
      if (reducedByUser || reducedBySystem) {
        gsap.set(targets, { autoAlpha: 1 })
        return
      }
      // Hidden at the offset until each element reaches 90% of the viewport height
      gsap.set(targets, { autoAlpha: 0, x, y })
      ScrollTrigger.batch(targets, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, { autoAlpha: 1, x: 0, y: 0, duration, stagger, ease: "power3.out", clearProps: "transform" })
        },
      })
    },
  )
  return () => mm.revert()
}
