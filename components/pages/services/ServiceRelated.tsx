import { IconArrowRight } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { SERVICE_PAGE_COPY } from "@/constants/service-page.constants"
import type { ServiceCard } from "@/types/service"

// "Découvrez nos autres services", built like the contact block of the home page (the one
// Thomas kept): one white block with a soft shadow on the page ground, split in two.
// - Side strip (brick wall, 4 columns from lg): the title and one line under it.
// - Main part (white, 8 columns from lg): the other service names in 2 columns, each with a
//   small orange arrow; hover turns the name orange and slides the arrow.
// Phones: the strip on top, the names in one column below. No photos, calm colours.
// Renders nothing when there is no other service.
export function ServiceRelated({ serviceCards }: { serviceCards: ServiceCard[] }) {
  if (serviceCards.length === 0) return null

  return (
    <section aria-labelledby="related-services-title" className="bg-bg w-full px-6 py-24 lg:px-12">
      <div data-anim="scroll-reveal" className="bg-paper invisible mx-auto grid max-w-7xl shadow-xl lg:grid-cols-12">
        <div className="brick-bg p-8 md:p-12 lg:col-span-4">
          <h2 id="related-services-title" className="text-title text-text mb-5 font-sans [word-spacing:-0.12em]">
            {SERVICE_PAGE_COPY.relatedTitle}
          </h2>
          <p className="text-lead text-text-muted">{SERVICE_PAGE_COPY.relatedLead}</p>
        </div>

        <ul className="grid content-center gap-x-10 gap-y-2 p-8 md:grid-cols-2 md:p-12 lg:col-span-8">
          {serviceCards.map((item) => (
            <li key={item.slug}>
              <TransitionLink
                href={`/services/${item.slug}`}
                className="keyboard-focus-ring group text-card-title text-text hover:text-primary-text flex items-center justify-between gap-4 py-3 transition-colors duration-200"
              >
                <span>{item.title}</span>
                <IconArrowRight className="text-primary size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
