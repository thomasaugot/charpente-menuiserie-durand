"use client"

import { createPortal } from "react-dom"
import { useToastStore } from "@/lib/store"
import { ToastItem } from "@/components/ui/ToastItem"
import { useLoaderGone } from "@/hooks/useAppReady"
import { useToasterPopover } from "@/hooks/useToasterPopover"

// Mounted ONCE in Providers. Renders nothing until the loader has left: a toast raised
// under the full-screen loader would burn its whole lifetime unseen.
export function Toaster() {
  const toasts = useToastStore((state) => state.toasts)
  const loaderGone = useLoaderGone()
  const containerRef = useToasterPopover(toasts.length)

  if (typeof document === "undefined" || !loaderGone || toasts.length === 0) return null

  return createPortal(
    <div
      ref={containerRef}
      popover="manual"
      // Bottom of the window, so the stack never covers the floating navbar at the top:
      // centred on phones, bottom-right from md. The bottom offset respects the iPhone home bar.
      className="z-toast fixed top-auto right-auto bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 m-0 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col gap-3 border-0 bg-transparent p-0 md:right-6 md:left-auto md:max-w-sm md:translate-x-0"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>,
    document.body,
  )
}
