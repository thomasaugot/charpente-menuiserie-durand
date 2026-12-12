"use client"

import { ContactHeader } from "@/components/pages/contact/ContactHeader"
import { ContactPanel } from "@/components/pages/contact/ContactPanel"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { initScrollReveal, initScrollRevealColumns } from "@/utils/animations/scroll-reveal"
import { initStaggeredFadeUpDelayed } from "@/utils/animations/staggered-fade-up"

// Client side of the /contact page: the header, then the contact block shared with the home
// page (form + phone, email, address, hours, area of work). Both are on the first screen,
// so both are imported statically.
export function ContactClient() {
  // The page's animations run HERE (each init finds its targets by data-anim).
  // critical: the header lines lift in. timeout: the contact block and the footer columns.
  useGSAPAnimations(() => ({
    critical: [initStaggeredFadeUpDelayed],
    timeout: [initScrollReveal, initScrollRevealColumns],
  }))

  // Layered so the page is not flat: the header sits on a brick-wall band, and the white
  // contact block rides up over the band's lower edge (negative margin), its shadow falling
  // onto the white ground below (overBrick: deeper shadow, flat grey details strip so it does
  // not melt into the band).
  return (
    <section aria-labelledby="contact-page-title" className="bg-bg w-full">
      <div className="brick-bg pt-below-navbar px-6 pb-40 lg:px-12 lg:pb-48">
        <div className="mx-auto max-w-7xl">
          <ContactHeader />
        </div>
      </div>
      <div className="relative -mt-28 px-6 pb-24 lg:-mt-36 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <ContactPanel formHeadingLevel="h2" overBrick />
        </div>
      </div>
    </section>
  )
}
