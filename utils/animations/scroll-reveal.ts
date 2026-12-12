"use client"

// Reveals the [data-anim="scroll-reveal"] elements of a component as they scroll into view:
// fade + travel back from an offset (x and/or y). Plays once. Elements entering the screen
// together are staggered. Replaces the old Framer Motion `whileInView` and the
// react-intersection-observer fade-ins.
// `reduced`: the visitor asked for no motion, so the elements are only revealed.
import { gsap, ScrollTrigger } from "@/lib/gsap"
import type { ScrollRevealOptions } from "@/types/motion"

export function initScrollReveal(
  root: HTMLElement,
  reduced: boolean,
  options: ScrollRevealOptions = {},
): () => void {
  const { x = 0, y = 0, duration = 0.4, stagger = 0.05 } = options

  const ctx = gsap.context(() => {
    const targets = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-anim='scroll-reveal']"))
    if (targets.length === 0) return
    if (reduced) {
      gsap.set(targets, { autoAlpha: 1 })
      return
    }

    // Hidden at the offset until each element reaches 90% of the viewport height
    gsap.set(targets, { autoAlpha: 0, x, y })
    ScrollTrigger.batch(targets, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration,
          stagger,
          ease: "power2.out",
          clearProps: "transform",
        })
      },
    })
  }, root)

  return () => ctx.revert()
}
