import { AREA_COPY } from "@/constants/area-pages.constants"
import type { AreaPage } from "@/types/area"

interface AreaHeaderProps {
  area: AreaPage
}

// Top of a local page: kicker, the ONE h1 ("Charpentier à Pontchâteau") and the lead on the
// brick band. The band runs on below the text so the white panel rides over its lower edge
// (same layering as /services, /realisations and /contact).
export function AreaHeader({ area }: AreaHeaderProps) {
  return (
    <div className="brick-bg pt-below-navbar px-6 pb-32 lg:px-12 lg:pb-40">
      <div className="mx-auto max-w-7xl">
        <p data-anim="stagger-item" className="text-hero-subtitle text-primary-text invisible">
          {AREA_COPY.kicker}
        </p>
        <h1
          id="area-title"
          data-anim="stagger-item"
          className="text-hero-title text-text invisible mt-3 font-sans [word-spacing:-0.12em]"
        >
          {area.heading}
        </h1>
        <p data-anim="stagger-item" className="text-hero-lead text-text-muted invisible mt-6 max-w-[48ch]">
          {area.lead}
        </p>
      </div>
    </div>
  )
}
