"use client"

// Every Zustand store of the app is created here. Zustand holds UI state only.
import { create } from "zustand"
import type { Toast, ToastType } from "@/types/toast"

interface ToastState {
  toasts: Toast[]
  push: (message: string, type: ToastType) => void
  dismiss: (id: number) => void
}

// Counter for toast ids (ids only need to be unique, not meaningful)
let nextToastId = 1

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  // Identical toasts are deduplicated HERE, not at the call site: React StrictMode runs
  // effects twice in dev and a navigation can re-run the code that raised the toast.
  push: (message, type) =>
    set((state) => {
      if (state.toasts.some((t) => t.message === message && t.type === type)) return state
      return { toasts: [...state.toasts, { id: nextToastId++, message, type }] }
    }),
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}))

// Raises a toast from anywhere (components, handlers, services): showToast("Message envoyé", "success").
// The Toaster mounted in Providers renders it.
export function showToast(message: string, type: ToastType = "success") {
  useToastStore.getState().push(message, type)
}
