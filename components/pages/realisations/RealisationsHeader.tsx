import { Button } from "@/components/ui/Button"
import { REALISATIONS_COPY } from "@/constants/realisations.constants"

interface RealisationsHeaderProps {
  // Services that have at least one job
  filters: { slug: string; title: string }[]
  // Service picked, null = all jobs
  activeFilter: string | null
  onFilter: (slug: string | null) => void
  // Number of jobs shown, announced next to the filters
  shownCount: number
}

// Top of "Nos réalisations": kicker, the ONE h1 of the page and a short factual line on a
// brick-wall band (same layering as /contact), then the filter buttons (one per service that
// has jobs) in a white panel riding up over the band's lower edge, its shadow falling on the
// white ground below. Same left edge as every page.
// Filters are real buttons with aria-pressed; the active one is charcoal, the others white
// with a thin border, square corners.
export function RealisationsHeader({ filters, activeFilter, onFilter, shownCount }: RealisationsHeaderProps) {
  const filterClasses = (isActive: boolean) =>
    `text-body font-display border-2 px-4 py-2 transition-colors duration-200 ${
      isActive ? "bg-text border-text text-paper" : "bg-paper border-field-border text-text hover:border-text"
    }`

  return (
    <section aria-labelledby="realisations-title" className="bg-bg w-full">
      {/* Brick band: the page title */}
      <div className="brick-bg pt-below-navbar px-6 pb-32 lg:px-12 lg:pb-40">
        <div className="mx-auto max-w-7xl">
          <p data-anim="stagger-item" className="text-hero-subtitle text-primary-text invisible">
            {REALISATIONS_COPY.kicker}
          </p>
          <h1
            id="realisations-title"
            data-anim="stagger-item"
            className="text-hero-title text-text invisible mt-3 font-sans [word-spacing:-0.12em]"
          >
            {REALISATIONS_COPY.title}
          </h1>
          <p data-anim="stagger-item" className="text-hero-lead text-text-muted invisible mt-6 max-w-[48ch]">
            {REALISATIONS_COPY.lead}
          </p>
        </div>
      </div>

      {/* White filter panel overlapping the band (negative margin).
          Phones (below md): the panel spans the full screen width and the filters scroll
          sideways inside it right to the screen edge. A panel with side margins cut the row
          off in the middle of the screen, which read as broken. */}
      <div className="relative -mt-16 px-6 pb-16 max-md:px-0 lg:-mt-20 lg:px-12">
        <div data-anim="stagger-item" className="bg-paper shadow-raised invisible mx-auto max-w-7xl p-6 max-md:px-0 max-md:py-5 md:p-8">
          <ul aria-label={REALISATIONS_COPY.filtersLabel} className="flex flex-wrap gap-2 max-md:flex-nowrap max-md:overflow-x-auto max-md:px-6 max-md:[scrollbar-width:none]">
            <li className="max-md:shrink-0">
              <Button
                variant="bare"
                size="none"
                aria-pressed={activeFilter === null}
                onClick={() => onFilter(null)}
                className={filterClasses(activeFilter === null)}
              >
                {REALISATIONS_COPY.all}
              </Button>
            </li>
            {filters.map((filter) => (
              <li key={filter.slug} className="max-md:shrink-0">
                <Button
                  variant="bare"
                  size="none"
                  aria-pressed={activeFilter === filter.slug}
                  onClick={() => onFilter(filter.slug)}
                  className={filterClasses(activeFilter === filter.slug)}
                >
                  {filter.title}
                </Button>
              </li>
            ))}
          </ul>
          {/* Read out when a filter changes the list */}
          <p aria-live="polite" className="sr-only">
            {shownCount} {shownCount > 1 ? "chantiers" : "chantier"}
          </p>
        </div>
      </div>
    </section>
  )
}
