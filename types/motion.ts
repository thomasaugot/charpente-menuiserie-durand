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
