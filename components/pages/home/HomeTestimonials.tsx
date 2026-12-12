import { HomeGoogleWidget } from "@/components/pages/home/HomeGoogleWidget"
import { HomeTestimonialItem } from "@/components/pages/home/HomeTestimonialItem"
import { TESTIMONIALS_COPY, TESTIMONIALS_THREAD, avis } from "@/constants/testimonials.constants"

// "Ce que disent nos clients" as a conversation: each review is a message bubble, one after
// the other, alternating left and right like a chat thread, on the brick ground (white bubbles; between the white projects and the white contact
// section right after it).
//
// Layout:
// - Title, number of reviews and the Google link on top.
// - Then the thread (four reviews, TESTIMONIALS_THREAD), max 56rem wide: bubbles at most ~36rem wide, odd ones on the left, even
//   ones on the right (all on the left on phones).
export function HomeTestimonials() {
  // The four reviews of the thread, in TESTIMONIALS_THREAD order
  const thread = TESTIMONIALS_THREAD.flatMap((author) => avis.filter((item) => item.author === author))

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="brick-bg px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div data-anim="scroll-reveal" className="invisible mb-14 flex flex-col items-start gap-5">
          <div>
            <h2 id="testimonials-title" className="text-title font-sans [word-spacing:-0.12em] text-text">
              {TESTIMONIALS_COPY.title}
            </h2>
          </div>
          <p className="text-lead font-display text-text-muted">
            {avis.length} {TESTIMONIALS_COPY.countSuffix}
          </p>
          <HomeGoogleWidget />
        </div>

        {/* The thread keeps a narrower column so the bubbles alternate left / right */}
        <ul className="flex max-w-4xl flex-col gap-6">
          {thread.map((item, index) => (
            <li
              key={item.author}
              data-anim="scroll-reveal"
              className={`invisible max-w-[36rem] ${index % 2 === 1 ? "md:self-end" : "md:self-start"}`}
            >
              <HomeTestimonialItem text={item.text} author={item.author} date={item.date} side={index % 2 === 1 ? "right" : "left"} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
