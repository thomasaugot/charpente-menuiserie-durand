"use client"

import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { useToastStore } from "@/lib/store"
import { ToastItem } from "@/components/ui/ToastItem"
import { useLoaderGone } from "@/hooks/useAppReady"

// Mounted ONCE in Providers. Renders nothing until the loader has left: a toast raised
// under the full-screen loader would burn its whole lifetime unseen.
export function Toaster() {
  const toasts = useToastStore((state) => state.toasts)
  const loaderGone = useLoaderGone()
  const containerRef = useRef<HTMLDivElement>(null)

  // popover="manual" puts the container in the TOP LAYER, above any open <dialog>
  useEffect(() => {
    const container = containerRef.current
    if (!container || toasts.length === 0) return
    if (!container.matches(":popover-open")) container.showPopover()
  }, [toasts])

  if (typeof document === "undefined" || !loaderGone || toasts.length === 0) return null

  return createPortal(
    <div
      ref={containerRef}
      popover="manual"
      className="z-toast fixed top-6 left-1/2 m-0 flex -translate-x-1/2 flex-col gap-3 border-0 bg-transparent p-0"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>,
    document.body,
  )
}
