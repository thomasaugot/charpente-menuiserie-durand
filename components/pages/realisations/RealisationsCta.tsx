import { ButtonLink } from "@/components/ui/ButtonLink"
import { IconArrowRight } from "@/components/ui/Icons"
import { PhoneLink } from "@/components/ui/PhoneLink"
import { REASSURANCE } from "@/constants/contact.constants"
import { REALISATIONS_CTA } from "@/constants/realisations.constants"
import { QUOTE_ACTION } from "@/constants/site.constants"

// Closing block of "Nos réalisations", in the calm pattern Thomas kept (the home contact
// block, "Découvrez nos autres services"): one white panel with a soft shadow.
// - Brick strip (left, 5 columns from lg): the question and one line.
// - White part: the quote button (to the form on the home page), the phone, and the
//   reassurance approved by the owner (free quote, ten-year insurance).
// Phones: the strip on top, the actions below.
export function RealisationsCta() {
  return (
    <section aria-labelledby="realisations-cta-title" className="w-full px-6 pb-24 lg:px-12">
      <div data-anim="scroll-reveal" className="bg-paper invisible mx-auto grid max-w-7xl shadow-xl lg:grid-cols-12">
        <div className="brick-bg p-8 md:p-12 lg:col-span-5">
          <h2 id="realisations-cta-title" className="text-title text-text mb-5 font-sans [word-spacing:-0.12em]">
            {REALISATIONS_CTA.title}
          </h2>
          <p className="text-lead text-text-muted">{REALISATIONS_CTA.lead}</p>
        </div>

        <div className="flex flex-col justify-center gap-6 p-8 md:p-12 lg:col-span-7">
          <div className="flex flex-col items-stretch gap-4 md:flex-row md:items-center">
            <ButtonLink href={QUOTE_ACTION.href} size="lg" className="group shadow-lg">
              {QUOTE_ACTION.label}
              <IconArrowRight className="size-4.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </ButtonLink>
            <PhoneLink
              className="text-button border-field-border bg-paper text-text hover:bg-surface-2 justify-center gap-3 border-2 px-10 py-4 transition-colors"
              iconClassName="size-4 text-primary"
            />
          </div>
          <p className="text-body text-text-muted flex flex-wrap gap-x-6 gap-y-1">
            <span>{REASSURANCE.quote}</span>
            <span>{REASSURANCE.insurance}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
