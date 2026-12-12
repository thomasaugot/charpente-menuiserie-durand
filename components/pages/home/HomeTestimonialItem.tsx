import { IconQuote, IconStar } from "@/components/ui/Icons"
import type { Testimonial } from "@/types/testimonial"

interface HomeTestimonialItemProps extends Testimonial {
  // true for the repeated copies that make the marquee loop: hidden from screen readers
  isDuplicate?: boolean
}

// One review card of the sliding testimonials band: five stars, the quote, and the author
// (round initial, name, date).
export function HomeTestimonialItem({ text, author, date, isDuplicate = false }: HomeTestimonialItemProps) {
  const initial = author.charAt(0).toUpperCase()

  return (
    <figure
      aria-hidden={isDuplicate || undefined}
      className="border-paper/28 bg-paper/18 shadow-glass-faint flex w-80 shrink-0 flex-col gap-3 rounded-2xl border p-6 backdrop-blur-lg lg:w-96"
    >
      <div aria-hidden="true" className="flex gap-0.5">
        {[0, 1, 2, 3, 4].map((star) => (
          <IconStar key={star} size={16} className="text-secondary" />
        ))}
      </div>

      <IconQuote size={24} className="text-primary shrink-0" />
      <blockquote className="text-body font-display text-paper">{text}</blockquote>

      <figcaption className="border-paper/20 mt-auto flex items-center gap-3 border-t pt-3">
        <span
          aria-hidden="true"
          className="text-body-sm bg-primary text-on-primary flex size-9 shrink-0 items-center justify-center rounded-full"
        >
          {initial}
        </span>
        <span>
          <span className="text-body font-display text-paper block">{author}</span>
          {date && <span className="text-body-sm font-display text-paper/70 block">{date}</span>}
        </span>
      </figcaption>
    </figure>
  )
}
