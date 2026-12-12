"use client"

// Small hooks reading AppReadyContext. They throw outside the provider so a missing
// <AppReadyProvider> is found at once instead of leaving animations silently dead.
import { useContext } from "react"
import { AppReadyContext } from "@/contexts/AppReadyContext"

function useAppReadyContext() {
  const ctx = useContext(AppReadyContext)
  if (!ctx) throw new Error("AppReadyContext hooks must be used inside <AppReadyProvider>")
  return ctx
}

// true once fonts are loaded and the minimum delay has passed: the loader may start leaving.
export function useAppReady(): boolean {
  return useAppReadyContext().appReady
}

// Signals that the page content is ready (called by usePageReady only).
export function useMarkReady(): () => void {
  return useAppReadyContext().markReady
}

// true once the PageLoader has fully left the screen: first-paint entrances gate on this.
export function useLoaderGone(): boolean {
  return useAppReadyContext().loaderGone
}

// Called by the PageLoader when its exit animation has finished.
export function useMarkLoaderGone(): () => void {
  return useAppReadyContext().markLoaderGone
}
