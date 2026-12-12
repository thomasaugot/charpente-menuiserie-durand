"use client"

import { useEffect, useRef, useState } from "react"
import { LOADER_MIN_DURATION_MS } from "@/constants/loader.constants"
import { LOADER_LABELS } from "@/constants/ui.constants"
import { useAppReady, useMarkLoaderGone } from "@/hooks/useAppReady"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { exitLoader, initLoader } from "@/utils/animations/loader-animations"
import { announce } from "@/utils/announce"

// Life of the initial PageLoader (the component only draws it):
// - plays its entrance from the very first paint (it cannot use useGSAPAnimations, which
//   waits for loaderGone, i.e. for this loader to leave); each init returns its own cleanup
// - once the app is ready AND the minimum display time has passed, it opens; as it starts to
//   open it calls markLoaderGone() (which unlocks every entrance animation, so the page enters
//   while being uncovered), and once gone it unmounts and tells screen readers
export function usePageLoader() {
  const appReady = useAppReady()
  const markLoaderGone = useMarkLoaderGone()
  const { preference } = useMotionPreference()
  const reduced = preference === "reduced"

  const [visible, setVisible] = useState(true)
  // Stamped inside the effect: Date.now() during render would be impure
  const startTime = useRef(0)

  // Entrance: the two halves of the mark slide together. initLoader returns its own cleanup.
  useEffect(() => {
    startTime.current = Date.now()
    return initLoader(reduced)
  }, [reduced])

  // Exit: once the app is ready AND the minimum display time has passed, the overlay fades out.
  // If the motion preference flips meanwhile, the cleanup reverts the exit and the effect
  // starts it again with the new preference (nothing is left half-done).
  useEffect(() => {
    if (!appReady) return
    let cleanupExit: (() => void) | undefined
    const remaining = Math.max(0, LOADER_MIN_DURATION_MS - (Date.now() - startTime.current))
    const timer = window.setTimeout(() => {
      cleanupExit = exitLoader(
        reduced,
        // the screen starts to open: unlock the page's entrance so it plays while uncovered
        () => markLoaderGone(),
        // the halves are gone: unmount the loader and tell screen readers
        () => {
          setVisible(false)
          announce(LOADER_LABELS.ready)
        },
      )
    }, remaining)
    return () => {
      window.clearTimeout(timer)
      cleanupExit?.()
    }
  }, [appReady, reduced, markLoaderGone])

  return visible
}
