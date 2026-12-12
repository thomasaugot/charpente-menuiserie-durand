"use client"

import type { ButtonHTMLAttributes, ReactNode } from "react"

type ButtonVariant = "filled" | "outlined" | "text" | "glass" | "bare"
type ButtonSize = "sm" | "md" | "lg" | "icon" | "none"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  // While true: disabled, aria-busy, same width (no layout jump)
  loading?: boolean
  icon?: ReactNode
}

// Looks of the variants, all from semantic tokens.
// - filled / outlined : the pill call-to-action buttons
// - text              : a link-like button (label + icon, no box), e.g. "Voir plus"
// - glass             : round translucent button over a dark photo (lightbox arrows, close)
// - bare              : no look at all, only focus ring and cursor: the caller draws the whole
//                       button (thumbnails and photo tiles that open the lightbox)
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  filled:
    "text-button gap-2 rounded-full border border-primary bg-primary text-on-primary transition-colors duration-200 hover:bg-primary-hover",
  outlined:
    "text-button gap-2 rounded-full border border-primary bg-transparent text-primary transition-colors duration-200 hover:bg-primary hover:text-on-primary",
  text: "text-button flex-col gap-1 bg-transparent text-text transition-colors duration-200 hover:text-primary",
  glass:
    "rounded-full border border-paper/10 bg-paper/5 text-paper/60 transition-all duration-200 hover:border-paper/25 hover:bg-paper/10 hover:text-paper",
  bare: "",
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-5 py-2",
  md: "px-8 py-3",
  lg: "px-10 py-4",
  icon: "size-10",
  none: "",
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
      className={`keyboard-focus-ring inline-flex items-center justify-center disabled:opacity-60 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </button>
  )
}
