"use client"

import { HomeGoogleWidget } from "@/components/pages/home/HomeGoogleWidget"
import { HomeTestimonialItem } from "@/components/pages/home/HomeTestimonialItem"
import { avis } from "@/constants/testimonials.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initScrollReveal } from "@/utils/animations/scroll-reveal"

// How many times the list of reviews is repeated so the sliding band never shows an empty end
const MARQUEE_COPIES = [0, 1, 2, 3]

// "Ils nous ont fait confiance": a band of review cards sliding endlessly over a wood photo
// (CSS animation, pauses on hover), then the link to the Google reviews.
export function HomeTestimonials() {
  const { preference } = useMotionPreference()
  const rootRef = useGSAPAnimations<HTMLElement>(
    () => ({ critical: [(root) => initScrollReveal(root, preference === "reduced", { y: 16, duration: 0.4 })] }),
    [preference],
  )

  return (
    <section
      ref={rootRef}
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative overflow-hidden py-24 lg:py-32"
    >
      <div aria-hidden="true" className="wood-bg absolute inset-0" />
      <div aria-hidden="true" className="from-ink/32 via-ink/26 to-ink/22 absolute inset-0 bg-linear-to-b" />

      <div className="relative z-10">
        <div className="mx-auto mb-16 w-full max-w-350 px-8 md:px-16 lg:px-24">
          <h2 id="testimonials-title" aria-label="Ils nous ont fait confiance" className="text-section-title text-paper">
            <span aria-hidden="true" className="text-initial text-paper/80">I</span>
            <span aria-hidden="true">ls nous ont fait confiance</span>
          </h2>
        </div>

        <div className="marquee-track mb-16 overflow-hidden">
          <div className="animate-marquee-left flex w-max gap-4 px-4">
            {MARQUEE_COPIES.map((copy) =>
              avis.map((item, index) => (
                <HomeTestimonialItem
                  key={`${copy}-${index}`}
                  text={item.text}
                  author={item.author}
                  date={item.date}
                  isDuplicate={copy > 0}
                />
              )),
            )}
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-350 justify-center px-8 lg:px-24">
          <div data-anim="scroll-reveal" className="invisible">
            <HomeGoogleWidget />
          </div>
        </div>
      </div>
    </section>
  )
}
