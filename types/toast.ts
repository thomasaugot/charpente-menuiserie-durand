// Kinds of toast the Toaster can show.
export type ToastType = "success" | "error" | "warning" | "info"

// One toast waiting on screen.
export interface Toast {
  id: number
  message: string
  type: ToastType
}
