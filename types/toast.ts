// Kinds of toast the Toaster can show.
export type ToastType = "success" | "error" | "warning" | "info"

// One toast waiting on screen.
export interface Toast {
  id: number
  message: string
  type: ToastType
  // Who raised it (e.g. "contact-form"), used to clear that source's earlier toasts
  source?: string
}
