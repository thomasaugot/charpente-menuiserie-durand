"use client"

import { useEffect } from "react"
import { useToastStore } from "@/lib/store"
import { announce } from "@/utils/announce"
import { IconAlert, IconCheck, IconInfo } from "@/components/ui/Icons"
import type { Toast, ToastType } from "@/types/toast"

// An error must be READ before it can be acted on; a success only confirms what was done.
const DURATION_MS: Record<ToastType, number> = {
  success: 4000,
  info: 5000,
  warning: 7000,
  error: 9000,
}

const TYPE_CLASSES: Record<ToastType, string> = {
  success: "bg-ink text-paper",
  info: "bg-ink text-paper",
  warning: "bg-secondary text-ink",
  error: "bg-danger text-paper",
}

// One toast: announces itself, then dismisses itself after its type's duration.
// The timer starts when it MOUNTS, i.e. after the loader is gone (see Toaster below).
export function ToastItem({ toast }: { toast: Toast }) {
  const dismiss = useToastStore((state) => state.dismiss)

  useEffect(() => {
    announce(toast.message, toast.type === "error" ? "assertive" : "polite")
    const timer = window.setTimeout(() => dismiss(toast.id), DURATION_MS[toast.type])
    return () => window.clearTimeout(timer)
  }, [toast, dismiss])

  const Icon = toast.type === "success" ? IconCheck : toast.type === "info" ? IconInfo : IconAlert

  return (
    <div
      className={`text-body-sm flex items-center gap-3 rounded-lg px-5 py-3 shadow-lg ${TYPE_CLASSES[toast.type]}`}
    >
      <Icon className="h-5 w-5 shrink-0" />
      <span>{toast.message}</span>
    </div>
  )
}
