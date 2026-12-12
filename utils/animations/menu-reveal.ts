"use client"

// Opening of the mobile menu: the whole panel fades in while dropping 12px, then the
// [data-anim="menu-item"] links slide in from the left one after the other (0.05s apart),
// and the [data-anim="menu-footer"] block fades in last.
import { gsap } from "@/lib/gsap"

export function initMenuReveal(root: HTMLElement, reduced: boolean): () => void {
  const ctx = gsap.context(() => {
    const items = root.querySelectorAll("[data-anim='menu-item']")
    const footer = root.querySelectorAll("[data-anim='menu-footer']")
    if (reduced) {
      gsap.set([root, items, footer], { autoAlpha: 1 })
      return
    }
    gsap.fromTo(
      root,
      { autoAlpha: 0, y: -12 },
      { autoAlpha: 1, y: 0, duration: 0.25, ease: "power2.out", clearProps: "transform" },
    )
    gsap.fromTo(
      items,
      { autoAlpha: 0, x: -14 },
      { autoAlpha: 1, x: 0, duration: 0.25, delay: 0.05, stagger: 0.05, ease: "power2.out", clearProps: "transform" },
    )
    gsap.fromTo(footer, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, delay: 0.35 })
  }, root)
  return () => ctx.revert()
}
