"use client"

import dynamic from "next/dynamic"
import { ServicesListHeader } from "@/components/pages/services-list/ServicesListHeader"
import { ServicesListItem } from "@/components/pages/services-list/ServicesListItem"
import { SERVICES_LIST_COPY } from "@/constants/services-list.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { initScrollReveal, initScrollRevealColumns } from "@/utils/animations/scroll-reveal"
import { initStaggeredFadeUpDelayed } from "@/utils/animations/staggered-fade-up"
import type { ServiceSummary } from "@/types/service"

// Below the index: separate chunk (14-PERFORMANCE). The same calm closing call to action as
// "Nos réalisations" (white panel + brick strip, approved by Thomas).
const RealisationsCta = dynamic(() =>
  import("@/components/pages/realisations/RealisationsCta").then((m) => m.RealisationsCta),
)

interface ServicesListClientProps {
  // Every service, in the order of the navbar's services menu (utils/services-list.ts)
  services: ServiceSummary[]
}

// Client side of /services: the brick band with the title, then ONE white panel riding over
// the band's lower edge with every service as an index line (small photo, name, description),
// two columns on a desktop. Readable at a glance; not a grid of big photo cards, which the home
// and réalisations pages already use. Then the closing call to action.
export function ServicesListClient({ services }: ServicesListClientProps) {
  // The page's animations run HERE (each init finds its targets by data-anim).
  // critical: the header lines lift in. timeout: the index panel, the CTA and the footer.
  useGSAPAnimations(() => ({
    critical: [initStaggeredFadeUpDelayed],
    timeout: [initScrollReveal, initScrollRevealColumns],
  }))

  return (
    <div className="bg-bg flex min-h-screen flex-col">
      <section aria-labelledby="services-list-title" className="w-full">
        <ServicesListHeader />
        <div className="relative -mt-20 px-6 pb-24 lg:-mt-28 lg:px-12">
          <ul
            aria-label={SERVICES_LIST_COPY.listLabel}
            data-anim="scroll-reveal"
            className="bg-paper shadow-raised invisible mx-auto grid max-w-7xl gap-x-8 gap-y-2 p-5 md:p-8 lg:grid-cols-2"
          >
            {services.map((service) => (
              <li key={service.slug}>
                <ServicesListItem service={service} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <RealisationsCta />
    </div>
  )
}
