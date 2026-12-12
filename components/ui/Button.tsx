import type { ButtonHTMLAttributes, ReactNode } from "react"
import { BUTTON_SIZE_CLASSES, BUTTON_VARIANT_CLASSES } from "@/constants/button-styles.constants"
import type { ButtonSize, ButtonVariant } from "@/types/button"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  // While true: disabled, aria-busy, same width (no layout jump)
  loading?: boolean
  icon?: ReactNode
}

// The only <button> of the app. `type` defaults to "button": a native button inside a
// <form> would otherwise submit it. Pass type="submit" on the one that should.
export function Button({
  variant = "filled",
  size = "md",
  loading = false,
  icon,
  type = "button",
  className = "",
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading ? "true" : undefined}
      className={`keyboard-focus-ring inline-flex items-center justify-center disabled:opacity-60 ${BUTTON_VARIANT_CLASSES[variant]} ${BUTTON_SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}
