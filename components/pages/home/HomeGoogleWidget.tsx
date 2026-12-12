import Image from "next/image"
import { RatingStars } from "@/components/ui/RatingStars"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { GOOGLE_REVIEWS_URL } from "@/constants/contact.constants"
import { NEW_TAB_NOTE } from "@/constants/site.constants"
import { GOOGLE_WIDGET } from "@/constants/testimonials.constants"

// White block (square corners, soft shadow) linking to the company's Google reviews (logo, five stars, invitation).
// Opens in a new tab; a plain link, no third-party script is loaded.
export function HomeGoogleWidget() {
  return (
    <TransitionLink
      href={GOOGLE_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="keyboard-focus-ring bg-paper hover:bg-surface-2 flex items-center gap-5 px-6 py-4 shadow-md transition-colors duration-300"
    >
      <Image
        src={GOOGLE_WIDGET.logo.src}
        alt={GOOGLE_WIDGET.logo.alt}
        width={GOOGLE_WIDGET.logo.width}
        height={GOOGLE_WIDGET.logo.height}
        className="shrink-0"
      />
      <span className="flex flex-col gap-1">
        <RatingStars />
        <span className="text-body-sm font-display text-text">{GOOGLE_WIDGET.label}</span>
        <span className="sr-only">{NEW_TAB_NOTE}</span>
      </span>
    </TransitionLink>
  )
}
