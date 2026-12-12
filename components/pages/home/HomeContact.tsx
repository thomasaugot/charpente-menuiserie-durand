import { ContactPanel } from "@/components/pages/contact/ContactPanel"
import { CONTACT_SECTION } from "@/constants/contact.constants"

// "Contactez-nous" on the home page (between the brick testimonials and the dark footer):
// header, then the contact block shared with the /contact page (ContactPanel).
export function HomeContact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-bg relative px-6 py-24 lg:px-12">
      <div className="mx-auto w-full max-w-7xl">
        <div data-anim="scroll-reveal" className="invisible mb-12 max-w-3xl">
          <p className="text-hero-subtitle text-primary-text mb-3">{CONTACT_SECTION.eyebrow}</p>
          <h2 id="contact-title" className="text-title font-sans [word-spacing:-0.12em] text-text mb-5">
            {CONTACT_SECTION.title}
          </h2>
          <p className="text-intro text-text-muted">{CONTACT_SECTION.lead}</p>
        </div>

        <ContactPanel />
      </div>
    </section>
  )
}
