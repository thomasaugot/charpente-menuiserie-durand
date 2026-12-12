import type { ToastType } from "@/types/toast"

// How long each kind of toast stays on screen: an error must be READ before it can be acted
// on, a success only confirms what was just done (07-UI_PRIMITIVES).
export const TOAST_DURATION_MS: Record<ToastType, number> = {
  success: 4000,
  info: 5000,
  warning: 7000,
  error: 9000,
}

// Colours of each kind of toast
export const TOAST_TYPE_CLASSES: Record<ToastType, string> = {
  success: "bg-ink text-paper",
  info: "bg-ink text-paper",
  warning: "bg-secondary text-ink",
  error: "bg-danger text-paper",
}
