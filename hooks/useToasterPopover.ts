"use client"

import { useEffect, useRef } from "react"

// The toast container is popover="manual": showPopover() puts it in the TOP LAYER, above any
// open <dialog> (a toast in plain body would render behind the mobile menu or the lightbox).
// It is shown again each time the list of toasts changes, so it stays the newest top-layer entry.
export function useToasterPopover(toastCount: number) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container || toastCount === 0) return
    if (!container.matches(":popover-open")) container.showPopover()
  }, [toastCount])

  return containerRef
}
