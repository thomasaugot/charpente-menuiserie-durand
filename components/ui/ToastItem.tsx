"use client"

import { Button } from "@/components/ui/Button"
import { IconAlert, IconCheck, IconClose, IconInfo } from "@/components/ui/Icons"
import { TOAST_TYPE_CLASSES } from "@/constants/toast.constants"
import { TOAST_LABELS } from "@/constants/ui.constants"
import { useToastLifetime } from "@/hooks/useToastLifetime"
import type { Toast, ToastType } from "@/types/toast"

// Icon of each kind of toast (warnings and errors share the alert sign)
const TOAST_ICONS: Record<ToastType, typeof IconCheck> = {
  success: IconCheck,
  info: IconInfo,
  warning: IconAlert,
  error: IconAlert,
}

// One toast. useToastLifetime announces it and dismisses it after its type's duration.
export function ToastItem({ toast }: { toast: Toast }) {
  const dismiss = useToastLifetime(toast)
  const Icon = TOAST_ICONS[toast.type]

  return (
    <div className={`text-body-sm flex items-center gap-3 rounded-lg px-5 py-3 shadow-lg ${TOAST_TYPE_CLASSES[toast.type]}`}>
      <Icon className="h-5 w-5 shrink-0" />
      <span>{toast.message}</span>
      {/* Visible close button: a visitor can dismiss a toast that is in the way */}
      <Button
        variant="bare"
        size="none"
        onClick={dismiss}
        aria-label={TOAST_LABELS.close}
        className="-mr-2 ml-auto shrink-0 rounded-full p-2 opacity-80 transition-opacity duration-200 hover:opacity-100"
      >
        <IconClose className="size-3.5" />
      </Button>
    </div>
  )
}
