import type { ComponentProps } from "react"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { BUTTON_SIZE_CLASSES, BUTTON_VARIANT_CLASSES } from "@/constants/button-styles.constants"
import type { ButtonSize, ButtonVariant } from "@/types/button"

type ButtonLinkProps = ComponentProps<typeof TransitionLink> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

// A link that looks like a <Button>: same variants, same sizes, same focus ring.
// It goes through TransitionLink, so internal links crossfade and tel:/mailto: stay native.
// Use it for every "button" that navigates (a quote request, a call), never a <button>.
export function ButtonLink({ variant = "filled", size = "md", className = "", ...props }: ButtonLinkProps) {
  return (
    <TransitionLink
      className={`keyboard-focus-ring inline-flex items-center justify-center ${BUTTON_VARIANT_CLASSES[variant]} ${BUTTON_SIZE_CLASSES[size]} ${className}`}
      {...props}
    />
  )
}
