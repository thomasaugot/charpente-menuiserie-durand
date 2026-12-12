"use client"

import { IconArrowRight } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initScrollReveal } from "@/utils/animations/scroll-reveal"
import type { ServiceCard } from "@/types/service"

// "Découvrez tous nos services": links to every OTHER service, two columns, at the bottom of a
// service page. Renders nothing when there is no other service.
export function ServiceRelated({ serviceCards }: { serviceCards: ServiceCard[] }) {
  const { preference } = useMotionPreference()
  const rootRef = useGSAPAnimations<HTMLElement>(
    () => ({
      critical: [(root) => initScrollReveal(root, preference === "reduced", { y: 10, duration: 0.25, stagger: 0.03 })],
    }),
    [preference],
  )

  if (serviceCards.length === 0) return null

  return (
    <section
      ref={rootRef}
      aria-labelledby="related-services-title"
      className="mx-auto w-full max-w-350 px-6 pb-24 md:px-12 lg:px-20"
    >
      <div className="border-text/10 mb-10 border-t pt-14">
        <h2
          id="related-services-title"
          aria-label="Découvrez tous nos services"
          className="text-section-title text-text"
        >
          <span aria-hidden="true" className="text-initial text-primary">D</span>
          <span aria-hidden="true">écouvrez tous nos services</span>
        </h2>
      </div>

      <ul className="grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
        {serviceCards.map((item) => (
          <li key={item.slug} data-anim="scroll-reveal" className="invisible">
            <TransitionLink
              href={`/services/${item.slug}`}
              className="keyboard-focus-ring group border-text/15 text-text/80 hover:text-primary flex items-center justify-between border-b py-3 transition-colors duration-200"
            >
              <span className="text-lead font-display">{item.title}</span>
              <IconArrowRight size={18} className="text-text/45 group-hover:text-primary transition-all duration-200 group-hover:translate-x-1" />
            </TransitionLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
