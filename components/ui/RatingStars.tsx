import { IconStar } from "@/components/ui/Icons"
import { RATING_STARS } from "@/constants/site.constants"

// Five orange stars (every Google review of the firm is 5 out of 5). Decoration only:
// the review or the widget around it says it in words.
export function RatingStars() {
  return (
    <span aria-hidden="true" className="flex gap-0.5">
      {RATING_STARS.map((star) => (
        <IconStar key={star} className="size-4 text-primary shrink-0" />
      ))}
    </span>
  )
}
