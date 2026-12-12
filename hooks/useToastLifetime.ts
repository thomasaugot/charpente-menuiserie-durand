"use client"

import { useEffect } from "react"
import { TOAST_DURATION_MS } from "@/constants/toast.constants"
import { useToastStore } from "@/lib/store"
import { announce } from "@/utils/announce"
import type { Toast } from "@/types/toast"

// Life of one toast: it tells screen readers its message (errors assertively), then dismisses
// itself after its type's duration. The timer starts when the toast MOUNTS, i.e. after the
// page loader is gone (the Toaster renders nothing before), so it keeps its full time on screen.
// Returns `dismiss` for the visible close button.
export function useToastLifetime(toast: Toast) {
  const dismissToast = useToastStore((state) => state.dismiss)

  useEffect(() => {
    announce(toast.message, toast.type === "error" ? "assertive" : "polite")
    const timer = window.setTimeout(() => dismissToast(toast.id), TOAST_DURATION_MS[toast.type])
    return () => window.clearTimeout(timer)
  }, [toast, dismissToast])

  return () => dismissToast(toast.id)
}
