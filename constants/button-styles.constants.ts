// Looks of the pill buttons, shared by <Button> (components/ui/Button.tsx) and <ButtonLink>
// (components/ui/ButtonLink.tsx), so a link that looks like a button is drawn exactly like one.
import type { ButtonSize, ButtonVariant } from "@/types/button"

// Looks of the variants, all from semantic tokens.
// - filled / outlined : the pill call-to-action buttons
// - text              : a link-like button (label + icon, no box), e.g. "Voir plus"
// - glass             : round translucent button over a dark photo (lightbox arrows, close)
// - bare              : no look at all, only focus ring and cursor: the caller draws the whole
//                       button (thumbnails and photo tiles that open the lightbox)
export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  filled:
    "text-button gap-2 border border-primary bg-primary text-on-primary transition-colors duration-200 hover:bg-primary-hover",
  outlined:
    "text-button gap-2 border border-primary bg-transparent text-primary-text transition-colors duration-200 hover:bg-primary hover:text-on-primary",
  text: "text-button flex-col gap-1 bg-transparent text-text transition-colors duration-200 hover:text-primary-text",
  glass:
    "border border-paper/10 bg-paper/5 text-paper/60 transition-colors duration-200 hover:border-paper/25 hover:bg-paper/10 hover:text-paper",
  bare: "",
}

export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-5 py-2",
  md: "px-8 py-3",
  lg: "px-10 py-4",
  icon: "size-10",
  none: "",
}
