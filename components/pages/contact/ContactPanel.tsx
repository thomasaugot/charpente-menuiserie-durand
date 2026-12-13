import { HomeContactForm } from "@/components/pages/home/HomeContactForm"
import { PhoneLink } from "@/components/ui/PhoneLink"
import { ADDRESS, CONTACT_SECTION, EMAIL, HOURS } from "@/constants/contact.constants"

// The contact block shared by the home page ("Contactez-nous" section) and the /contact page:
// ONE white block (square corners, soft shadow). Inside, from lg: the form on the left (8 of
// 12 columns) and, on a brick-wall strip on the right, the phone, email, address, opening
// hours and area of work. Below lg: form, then the details.
interface ContactPanelProps {
  // Level of the form title, so the outline never skips: h3 under the home section's h2,
  // h2 under the /contact page's h1
  formHeadingLevel?: "h2" | "h3"
  // true on /contact, where the block is laid over a brick band: a deeper shadow, and the
  // details strip turns flat light grey so it does not melt into the brick behind it
  // (Thomas, Dec 2026: "now its great i love it")
  overBrick?: boolean
}

export function ContactPanel({ formHeadingLevel = "h3", overBrick = false }: ContactPanelProps) {
  const FormHeading = formHeadingLevel
  return (
    <div
      data-anim="scroll-reveal"
      className={`bg-paper invisible grid lg:grid-cols-12 ${overBrick ? "shadow-raised" : "shadow-xl"}`}
    >
      <div className="p-8 md:p-12 lg:col-span-8">
        <FormHeading className="text-heading-sm text-text mb-8">{CONTACT_SECTION.formTitle}</FormHeading>
        <HomeContactForm />
      </div>

      <div className={`p-8 md:p-12 lg:col-span-4 ${overBrick ? "bg-surface-2" : "brick-bg"}`}>
        <p className="text-body-sm font-display text-text-muted mb-1">{CONTACT_SECTION.phoneLabel}</p>
        <PhoneLink className="text-heading-sm font-display text-text hover:text-primary-text gap-3" iconClassName="size-5 text-primary" />

        <p className="text-body-sm font-display text-text-muted mt-8 mb-1">{CONTACT_SECTION.emailLabel}</p>
        <a
          href={`mailto:${EMAIL}`}
          className="keyboard-focus-ring text-body text-text hover:text-primary-text block break-all transition-colors"
        >
          {EMAIL}
        </a>

        <p className="text-body-sm font-display text-text-muted mt-8 mb-1">{CONTACT_SECTION.addressLabel}</p>
        <p className="text-body text-text">
          {ADDRESS.street}
          <br />
          {ADDRESS.zone}
          <br />
          {ADDRESS.city}
        </p>

        <p className="text-body-sm font-display text-text-muted mt-8 mb-2">{CONTACT_SECTION.hoursTitle}</p>
        <dl className="grid gap-1">
          {HOURS.map(({ day, time }) => (
            <div key={day} className="flex items-center justify-between gap-4">
              <dt className="text-body font-display text-text">{day}</dt>
              <dd className="text-body font-display text-text tabular-nums">{time}</dd>
            </div>
          ))}
        </dl>

        <p className="text-body-sm font-display text-text-muted mt-8 mb-1">{CONTACT_SECTION.zoneLabel}</p>
        <p className="text-body text-text">{CONTACT_SECTION.zone}</p>
      </div>
    </div>
  )
}
