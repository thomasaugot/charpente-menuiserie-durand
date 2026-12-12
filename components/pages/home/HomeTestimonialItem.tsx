import { RatingStars } from "@/components/ui/RatingStars"
import type { Testimonial } from "@/types/testimonial"

interface HomeTestimonialItemProps extends Testimonial {
  // Which side of the thread the bubble sits on: its pointed corner faces that side
  side: "left" | "right"
}

// One review as a message bubble of the testimonials thread: the quote in a white bubble
// (square corners, like every block of the page), then under it the author,
// the date and five stars.
export function HomeTestimonialItem({ text, author, date, side }: HomeTestimonialItemProps) {
  return (
    <figure className={side === "right" ? "md:text-right" : ""}>
      <blockquote
        className="bg-paper text-body text-text px-7 py-5 text-left shadow-md"
      >
        {text}
      </blockquote>
      <figcaption className={`mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 px-2 ${side === "right" ? "md:justify-end" : ""}`}>
        <span className="text-list-title font-display text-text">{author}</span>
        {date && <span className="text-body-sm font-display">{date}</span>}
        <RatingStars />
      </figcaption>
    </figure>
  )
}
