"use client"

// Every Zustand store of the app is created here. Zustand holds UI state only.
import { create } from "zustand"
import type { Toast, ToastType } from "@/types/toast"

interface ToastState {
  toasts: Toast[]
  // `source` names who raised the toast (e.g. "contact-form"), so that source can later
  // clear its own previous toasts
  push: (message: string, type: ToastType, source?: string) => void
  dismiss: (id: number) => void
  // Removes every toast raised by this source
  dismissBySource: (source: string) => void
}

// Counter for toast ids (ids only need to be unique, not meaningful)
let nextToastId = 1

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  // Identical toasts are deduplicated HERE, not at the call site: React StrictMode runs
  // effects twice in dev and a navigation can re-run the code that raised the toast.
  push: (message, type, source) =>
    set((state) => {
      if (state.toasts.some((t) => t.message === message && t.type === type)) return state
      return { toasts: [...state.toasts, { id: nextToastId++, message, type, source }] }
    }),
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
  dismissBySource: (source) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.source !== source) })),
}))

// Raises a toast from anywhere (components, handlers, services): showToast("Message envoyé", "success").
// The Toaster mounted in Providers renders it.
// Pass a `source` when a form raises several toasts over time: call dismissToastsFrom(source)
// first so the previous outcome does not stay on screen next to the new one.
export function showToast(message: string, type: ToastType = "success", source?: string) {
  useToastStore.getState().push(message, type, source)
}

// Removes every toast that was raised with this source.
export function dismissToastsFrom(source: string) {
  useToastStore.getState().dismissBySource(source)
}
