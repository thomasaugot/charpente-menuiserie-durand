"use client"

import dynamic from "next/dynamic"
import { AreaAside } from "@/components/pages/area/AreaAside"
import { AreaHeader } from "@/components/pages/area/AreaHeader"
import { ServicesListItem } from "@/components/pages/services-list/ServicesListItem"
import { AREA_COPY } from "@/constants/area-pages.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { initScrollReveal, initScrollRevealColumns } from "@/utils/animations/scroll-reveal"
import { initStaggeredFadeUpDelayed } from "@/utils/animations/staggered-fade-up"
import type { AreaPage } from "@/types/area"
import type { ServiceSummary } from "@/types/service"

// Below the panel: separate chunk (14-PERFORMANCE). The calm closing call to action shared
// with /services and /realisations.
const RealisationsCta = dynamic(() =>
  import("@/components/pages/realisations/RealisationsCta").then((m) => m.RealisationsCta),
)

interface AreaClientProps {
  area: AreaPage
  services: ServiceSummary[]
  otherAreas: AreaPage[]
}

// Client side of a local page (/charpentier/<slug>): the brick band with the h1, then ONE
// white panel riding over the band. Main column: the text about this sector, every service
// (index lines linking to the service pages) and the questions. Grey side column: the
// company and the other sectors. Then the closing call to action.
export function AreaClient({ area, services, otherAreas }: AreaClientProps) {
  // critical: the header lines lift in. timeout: the panel, the CTA and the footer columns
  // (the footer has no animation of its own: every page client must run initScrollRevealColumns).
  useGSAPAnimations(() => ({
    critical: [initStaggeredFadeUpDelayed],
    timeout: [initScrollReveal, initScrollRevealColumns],
  }))

  return (
    <div className="bg-bg flex min-h-screen flex-col">
      <section aria-labelledby="area-title" className="w-full">
        <AreaHeader area={area} />
        <div className="relative -mt-20 px-6 pb-24 lg:-mt-28 lg:px-12">
          <div data-anim="scroll-reveal" className="bg-paper shadow-raised invisible mx-auto grid max-w-7xl lg:grid-cols-12">
            <article className="p-6 md:p-12 lg:col-span-8">
              <div className="flex max-w-[65ch] flex-col gap-5">
                {area.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-lead text-text">
                    {paragraph}
                  </p>
                ))}
              </div>

              <h2 className="text-heading text-text mt-14 mb-4">{AREA_COPY.servicesTitle(area.name)}</h2>
              <ul aria-label={AREA_COPY.servicesLabel} className="-mx-3 grid gap-y-2">
                {services.map((service) => (
                  <li key={service.slug}>
                    <ServicesListItem service={service} headingLevel="h3" />
                  </li>
                ))}
              </ul>

              <h2 className="text-heading text-text mt-14 mb-6">{AREA_COPY.faqTitle}</h2>
              <dl className="flex max-w-[65ch] flex-col gap-8">
                {area.faq.map((item) => (
                  <div key={item.q}>
                    <dt className="text-card-title text-text">{item.q}</dt>
                    <dd className="text-lead text-text-muted mt-2">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </article>

            <AreaAside otherAreas={otherAreas} />
          </div>
        </div>
      </section>
      <RealisationsCta />
    </div>
  )
}
