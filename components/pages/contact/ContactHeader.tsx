import { CONTACT_SECTION } from "@/constants/contact.constants"

// Top of the /contact page: the ONE h1 of the page ("Contactez-nous", hero size like every
// page title, on one line when it fits) and the lead, on the brick band, same left edge as
// every page. The lines lift in one after the other (stagger-item).
export function ContactHeader() {
  return (
    <div>
      <h1
        id="contact-page-title"
        data-anim="stagger-item"
        className="text-hero-title text-text invisible font-sans [word-spacing:-0.12em]"
      >
        {CONTACT_SECTION.eyebrow}
      </h1>
      <p data-anim="stagger-item" className="text-intro text-text-muted invisible mt-5 max-w-[48ch]">
        {CONTACT_SECTION.lead}
      </p>
    </div>
  )
}
