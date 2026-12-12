import { SERVICES_LIST_COPY } from "@/constants/services-list.constants"

// Top of /services: kicker, the ONE h1 of the page (hero size, one line when it fits) and the
// lead on a brick-wall band. The band runs on below the text so the service cards can ride up
// over its lower edge (same layering as /contact and /realisations).
export function ServicesListHeader() {
  return (
    <div className="brick-bg pt-below-navbar px-6 pb-32 lg:px-12 lg:pb-40">
      <div className="mx-auto max-w-7xl">
        <p data-anim="stagger-item" className="text-hero-subtitle text-primary-text invisible">
          {SERVICES_LIST_COPY.kicker}
        </p>
        <h1
          id="services-list-title"
          data-anim="stagger-item"
          className="text-hero-title text-text invisible mt-3 font-sans [word-spacing:-0.12em]"
        >
          {SERVICES_LIST_COPY.title}
        </h1>
        <p data-anim="stagger-item" className="text-hero-lead text-text-muted invisible mt-6 max-w-[48ch]">
          {SERVICES_LIST_COPY.lead}
        </p>
      </div>
    </div>
  )
}
