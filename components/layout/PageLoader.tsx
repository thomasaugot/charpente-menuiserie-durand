"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useGSAP } from "@/lib/gsap"
import { useAppReady, useMarkLoaderGone } from "@/hooks/useAppReady"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initLoader, exitLoader } from "@/utils/animations/loader-animations"
import { announce } from "@/utils/announce"
import { LOADER_MIN_DURATION_MS } from "@/constants/loader.constants"

// Full-screen overlay of the INITIAL load only (later navigations are a content crossfade).
// Same look as the old AppLoader: white screen, the company logo, three pulsing dots.
// Mounted once in Providers, as a sibling of PageShell. Hands over to the page by calling
// markLoaderGone(), which unlocks every entrance animation gated on `loaderGone`.
export function PageLoader() {
  const appReady = useAppReady()
  const markLoaderGone = useMarkLoaderGone()
  const { preference } = useMotionPreference()
  const reduced = preference === "reduced"

  const [visible, setVisible] = useState(true)
  const rootRef = useRef<HTMLDivElement>(null)
  // Stamped inside the effect: Date.now() during render would be impure
  const startTime = useRef(0)
  const exitStarted = useRef(false)

  // The loader plays from the very first paint, so it cannot use useGSAPAnimations (which
  // waits for loaderGone, i.e. for this loader to leave). useGSAP scopes and reverts the tweens.
  useGSAP(
    () => {
      const root = rootRef.current
      if (!root) return
      startTime.current = Date.now()
      initLoader(root, reduced)
    },
    { scope: rootRef, dependencies: [reduced], revertOnUpdate: true },
  )

  // Once the app is ready AND the minimum display time has passed, the loader leaves
  useEffect(() => {
    if (!appReady || exitStarted.current) return
    exitStarted.current = true
    const remaining = Math.max(0, LOADER_MIN_DURATION_MS - (Date.now() - startTime.current))
    const timer = window.setTimeout(() => {
      const root = rootRef.current
      if (!root) return
      exitLoader(root, reduced, () => {
        setVisible(false)
        markLoaderGone()
        announce("Page chargée")
      })
    }, remaining)
    return () => window.clearTimeout(timer)
  }, [appReady, reduced, markLoaderGone])

  if (!visible) return null

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Chargement"
      className="z-loader bg-bg fixed inset-0 flex items-center justify-center"
    >
      <div data-anim="loader-content" className="invisible flex flex-col items-center gap-5">
        <Image
          src="/assets/images/logo.png"
          alt="Charpente Menuiserie Durand"
          width={240}
          height={60}
          priority
        />
        <div aria-hidden="true" className="flex items-center gap-2">
          <span data-anim="loader-dot" className="bg-primary block h-1.5 w-1.5 rounded-full" />
          <span data-anim="loader-dot" className="bg-primary block h-1.5 w-1.5 rounded-full" />
          <span data-anim="loader-dot" className="bg-primary block h-1.5 w-1.5 rounded-full" />
        </div>
      </div>
    </div>
  )
}
