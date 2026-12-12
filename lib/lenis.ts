"use client"

// The only file allowed to import lenis. Owns the single Lenis instance of the app,
// driven by GSAP's ticker so ScrollTrigger and Lenis share one clock.
import Lenis from "lenis"
import { gsap, ScrollTrigger } from "@/lib/gsap"

let lenisInstance: Lenis | null = null
let tickerCallback: ((time: number) => void) | null = null

export function getLenis(): Lenis | null {
  return lenisInstance
}

export function initLenis(): Lenis {
  if (lenisInstance) return lenisInstance

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  })

  // Without this, Lenis and ScrollTrigger run on separate rAF loops and their scroll
  // positions drift apart, which strobes every scrubbed animation.
  lenisInstance.on("scroll", ScrollTrigger.update)

  tickerCallback = (time: number) => {
    lenisInstance?.raf(time * 1000)
  }
  gsap.ticker.add(tickerCallback)
  gsap.ticker.lagSmoothing(0)

  // A pinned ScrollTrigger changes the document height: Lenis must re-read its limit.
  ScrollTrigger.addEventListener("refreshInit", () => lenisInstance?.resize())

  return lenisInstance
}

export function destroyLenis() {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback)
    tickerCallback = null
  }
  lenisInstance?.destroy()
  lenisInstance = null
}

export { Lenis }
