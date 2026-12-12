// Effective motion setting of the visitor: "reduced" means no movement, content is just revealed.
export type MotionPreference = "reduced" | "full"

// How a group of elements slides/fades in when it scrolls into view (utils/animations/scroll-reveal.ts).
export interface ScrollRevealOptions {
  // Starting offset in px (the element travels back to 0)
  x?: number
  y?: number
  duration?: number
  // Delay between two elements entering the screen together
  stagger?: number
}

// An animation init from utils/animations/: it finds its own targets in the document with
// [data-anim="..."] (never a ref, 05-ANIMATIONS). It receives the site's own reduced-motion
// toggle (the system setting is a gsap.matchMedia condition inside the init) and, for an exit
// animation, the callback to call once it has finished. It RETURNS ITS OWN CLEANUP.
export type AnimationFn = (reducedByUser: boolean, onDone: () => void) => void | (() => void)

// Tiers, from the most urgent to the least:
// - critical: immediately (hero, above-the-fold entrance)
// - raf     : next frame (draws and counters that need one paint)
// - timeout : after a tick (below-the-fold, decorative, carousels)
export interface AnimationSchedule {
  critical?: AnimationFn[]
  raf?: AnimationFn[]
  timeout?: AnimationFn[]
}
