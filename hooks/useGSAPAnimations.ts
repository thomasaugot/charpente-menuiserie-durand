"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { useAppReady, useLoaderGone } from "@/hooks/useAppReady"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import type { AnimationFn, AnimationSchedule } from "@/types/motion"

// Does nothing: the onDone handed to animations when the caller has no exit to finish
const noop = () => {}

// Runs a component's scroll-triggered and interactive animations once the app is ready, and
// runs their cleanups when they re-run or the component leaves (05-ANIMATIONS):
//
//   useGSAPAnimations(() => ({ critical: [initHeroAnimations] }))
//
// - The init functions are passed DIRECTLY, never wrapped. Each finds its own targets with
//   [data-anim="..."]: no ref anywhere.
// - `critical` (hero, above-the-fold entrance) waits for `loaderGone`, so an entrance never
//   plays under the still-visible PageLoader. `raf` and `timeout` (scroll-triggered,
//   below the first screen) wait for `appReady` (05-ANIMATIONS, "appReady != loaderGone").
// - Keyed on `pathname`: appReady is a one-shot flag, so without it the animations would run
//   once per session and be dead on every return to the page (15-CHECKLIST H).
// - Re-runs when the visitor flips the site's reduced-motion toggle.
// - `dependencies`: extra values that re-run the animations (the photo on screen...).
// - `onDone`: handed to every animation as its second argument (an exit calls it when finished).
//
// Tiers, from the most urgent to the least:
// - critical: immediately once the loader is gone (hero, above-the-fold entrance, and the
//             interactions that answer at once: menu, photo swap)
// - raf     : next frame (draws and counters that need one paint)
// - timeout : after a tick (below the first screen: scroll reveals)
export function useGSAPAnimations(
  buildSchedule: () => AnimationSchedule,
  dependencies: unknown[] = [],
  onDone: () => void = noop,
): void {
  const appReady = useAppReady()
  const loaderGone = useLoaderGone()
  const pathname = usePathname()
  const { preference } = useMotionPreference()

  useEffect(() => {
    if (!appReady) return

    const reducedByUser = preference === "reduced"
    const schedule = buildSchedule()
    const cleanups: (() => void)[] = []
    const rafHandles: number[] = []
    const timeoutHandles: number[] = []

    const run = (animation: AnimationFn) => {
      const cleanup = animation(reducedByUser, onDone)
      if (typeof cleanup === "function") cleanups.push(cleanup)
    }

    // The entrance tier only once the loader has left the screen
    if (loaderGone) schedule.critical?.forEach(run)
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
    }
    // buildSchedule and onDone are new functions on every render: the values they read are
    // listed in `dependencies` by the caller, exactly like the rule's dependency array.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appReady, loaderGone, pathname, preference, ...dependencies])
}
