"use client"

import { useState } from "react"
import { HomeServicePanels } from "@/components/pages/home/HomeServicePanels"
import { IconArrowRight } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { HOME_SERVICES } from "@/constants/home-services.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initScrollReveal } from "@/utils/animations/scroll-reveal"

// "Nos Services": numbered list of every service (each links to its page). Hovering or
// focusing one swaps the photos shown on the right (large screens).
export function HomeServices() {
  const { preference } = useMotionPreference()
  const [activeIndex, setActiveIndex] = useState(0)

  const rootRef = useGSAPAnimations<HTMLElement>(
    () => ({
      critical: [
        (root) => initScrollReveal(root, preference === "reduced", { x: -16, duration: 0.35, stagger: 0.04 }),
      ],
    }),
    [preference],
  )

  return (
    <section ref={rootRef} id="about" aria-labelledby="services-title" className="bg-text custom-pointer relative">
      <div aria-hidden="true" className="brick-texture pointer-events-none absolute inset-0 opacity-18" />
      {/* Orange slanted band: top on phones and tablets, bottom on desktop */}
      <div
        aria-hidden="true"
        className="polygon bg-primary absolute top-0 -right-30 z-20 h-11 w-[110vw] -scale-y-100 overflow-hidden md:-right-80 lg:hidden"
      />

      <div className="mx-auto flex w-full max-w-350 flex-col px-8 pt-20 pb-28 md:px-16 md:pt-24 md:pb-36 lg:px-24 lg:pt-28 lg:pb-40">
        <h2 id="services-title" aria-label="Nos Services" className="text-section-title text-paper mb-12 lg:mb-16">
          <span aria-hidden="true" className="text-initial text-primary">N</span>
          <span aria-hidden="true">os Services</span>
        </h2>

        <div className="flex flex-col items-stretch lg:flex-row lg:gap-16">
          {/* Left: numbered list */}
          <ul className="border-paper/10 flex w-full flex-col border-t lg:w-1/2">
            {HOME_SERVICES.map((service, index) => {
              const isActive = activeIndex === index
              return (
                <li key={service.id} data-anim="scroll-reveal" className="invisible">
                  <TransitionLink
                    href={service.endPoint}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className={`keyboard-focus-ring group border-paper/10 flex w-full items-center justify-between border-b py-4 transition-colors duration-200 lg:py-5 ${
                      isActive ? "text-primary" : "text-paper/70 hover:text-paper"
                    }`}
                  >
                    <span className="flex items-center gap-5 lg:gap-7">
                      <span
                        className={`text-body-sm font-mono shrink-0 tracking-widest transition-colors duration-200 ${
                          isActive ? "text-primary/70" : "text-paper/40"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-list-title font-display">{service.title}</span>
                    </span>
                    <IconArrowRight
                      size={16}
                      className={`transition-all duration-300 ${
                        isActive
                          ? "text-primary translate-x-1"
                          : "text-paper/30 group-hover:text-paper/60 group-hover:translate-x-1"
                      }`}
                    />
                  </TransitionLink>
                </li>
              )
            })}
          </ul>

          {/* Right: scattered photos, desktop only */}
          <HomeServicePanels activeIndex={activeIndex} />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="polygon bg-primary absolute -right-50 bottom-0 z-20 hidden h-14 w-[49vw] overflow-hidden lg:block xl:-right-61.25"
      />
    </section>
  )
}
