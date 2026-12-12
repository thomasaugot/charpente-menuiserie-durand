"use client"

import { useContext, useRef, type RefObject } from "react"
import { gsap, useGSAP } from "@/lib/gsap"
import { AppReadyContext } from "@/contexts/AppReadyContext"

// An animation: receives the component's root element, finds its targets with
// [data-anim="..."] inside it, and RETURNS ITS OWN CLEANUP (see 05-ANIMATIONS.md).
export type AnimationFn = (root: HTMLElement) => void | (() => void)

// Tiers, from the most urgent to the least:
// - critical: immediately (hero, above-the-fold entrance)
// - raf     : next frame (draws and counters that need one paint)
// - timeout : after a tick (below-the-fold, decorative, carousels)
export interface AnimationSchedule {
  critical?: AnimationFn[]
  raf?: AnimationFn[]
  timeout?: AnimationFn[]
}

// Runs a component's animations once the loader is gone and reverts them on unmount.
//
//   const rootRef = useGSAPAnimations<HTMLElement>(() => ({ critical: [initHeroReveal] }))
//   return <section ref={rootRef}>...</section>
//
// - ONE rootRef per component: it is the scope of every selector and of the cleanup.
// - Gated on `loaderGone`, so entrances never play under the still-visible PageLoader.
// - `dependencies` re-run the animations (e.g. [preference] for reduced motion).
export function useGSAPAnimations<T extends HTMLElement = HTMLElement>(
  buildSchedule: () => AnimationSchedule,
  dependencies: unknown[] = [],
): RefObject<T | null> {
  const rootRef = useRef<T | null>(null)
  const appReady = useContext(AppReadyContext)
  if (!appReady) throw new Error("useGSAPAnimations must be used inside <AppReadyProvider>")
  const { loaderGone } = appReady

  useGSAP(
    () => {
      const root = rootRef.current
      if (!loaderGone || !root) return

      const schedule = buildSchedule()
      const cleanups: (() => void)[] = []
      const rafHandles: number[] = []
      const timeoutHandles: number[] = []

      const run = (animation: AnimationFn) => {
        const cleanup = animation(root)
        if (typeof cleanup === "function") cleanups.push(cleanup)
      }

      schedule.critical?.forEach(run)
      schedule.raf?.forEach((animation) => {
        rafHandles.push(requestAnimationFrame(() => run(animation)))
      })
      schedule.timeout?.forEach((animation) => {
        timeoutHandles.push(window.setTimeout(() => run(animation), 0))
      })

      // One teardown for everything: pending frames/timers, then every animation's own cleanup
      return () => {
        rafHandles.forEach(cancelAnimationFrame)
        timeoutHandles.forEach(clearTimeout)
        cleanups.forEach((cleanup) => cleanup())
        gsap.killTweensOf(root)
      }
    },
    { scope: rootRef, dependencies: [loaderGone, ...dependencies], revertOnUpdate: true },
  )

  return rootRef
}
