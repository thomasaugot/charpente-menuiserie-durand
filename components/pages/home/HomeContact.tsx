"use client"

import { useEffect } from "react"
import { HomeContactForm } from "@/components/pages/home/HomeContactForm"
import { IconFacebook, IconInstagram } from "@/components/ui/Icons"
import { ADDRESS, PHONE_DISPLAY, PHONE_RAW, SOCIAL } from "@/constants/contact.constants"
import { initContactEmail } from "@/services/contact-email"

// Look of the small grey headings above each piece of contact information
const INFO_LABEL_CLASSES = "text-label font-display text-text/60 mb-1"

// Look of the two frosted glass cards (form, contact details)
const CARD_CLASSES = "border-paper/30 bg-paper/22 shadow-glass rounded-2xl border backdrop-blur-xl"

// Look of the round social media links
const SOCIAL_LINK_CLASSES =
  "keyboard-focus-ring bg-primary/10 hover:bg-primary group text-primary hover:text-on-primary flex size-10 items-center justify-center rounded-full transition-colors duration-300"

// "Contactez-nous pour discuter de votre projet": the contact form on the left, the phone,
// address, opening hours and social links on the right.
export function HomeContact() {
  // EmailJS needs its public key before the first send
  useEffect(() => {
    initContactEmail()
  }, [])

  return (
    <section id="contact" aria-labelledby="contact-title" className="brick-bg relative">
      <div
        aria-hidden="true"
        className="polygon bg-primary absolute top-0 -right-30 z-20 h-11 w-[110vw] -scale-y-100 overflow-hidden md:-right-60 lg:-right-50 lg:h-14 lg:w-[49vw] xl:-right-60"
      />
      <div className="mx-auto flex w-full max-w-350 flex-col px-6 pt-16 pb-20 md:px-12 lg:px-16 lg:pt-20 lg:pb-28">
        <h2
          id="contact-title"
          aria-label="Contactez-nous pour discuter de votre projet"
          className="text-section-title text-text mb-10 lg:mb-14"
        >
          <span aria-hidden="true" className="text-primary">C</span>
          <span aria-hidden="true">ontactez-nous pour discuter de votre projet</span>
        </h2>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* Form */}
          <div className={`${CARD_CLASSES} px-8 pt-8 pb-8`}>
            <h3 className="text-heading text-text mb-6 tracking-wider">Envoyer un message</h3>
            <HomeContactForm />
          </div>

          {/* Contact details */}
          <div className={`${CARD_CLASSES} flex flex-col gap-6 p-8`}>
            <h3 className="text-heading text-text tracking-wider">Nous contacter</h3>

            <div>
              <p className={INFO_LABEL_CLASSES}>Téléphone</p>
              <a
                href={`tel:${PHONE_RAW}`}
                className="keyboard-focus-ring text-body font-display text-text hover:text-primary transition-colors duration-300"
              >
                {PHONE_DISPLAY}
              </a>
            </div>

            <div className="border-text/10 border-t pt-4">
              <p className={INFO_LABEL_CLASSES}>Adresse</p>
              <address className="text-body font-display text-text not-italic">
                {ADDRESS.street}
                <br />
                {ADDRESS.city}
              </address>
            </div>

            <div className="border-text/10 border-t pt-4">
              <p className={INFO_LABEL_CLASSES}>Horaires</p>
              <p className="text-body font-display text-text">Ouvert du lundi au vendredi de 08h00 à 18h30</p>
              <p className="text-body-sm font-display mt-0.5">Fermé le week-end</p>
            </div>

            <div className="border-text/10 border-t pt-4">
              <p className={`${INFO_LABEL_CLASSES} mb-3`}>Réseaux sociaux</p>
              <div className="flex gap-3">
                <a
                  href={SOCIAL.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook (s'ouvre dans un nouvel onglet)"
                  className={SOCIAL_LINK_CLASSES}
                >
                  <IconFacebook size={17} />
                </a>
                <a
                  href={SOCIAL.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (s'ouvre dans un nouvel onglet)"
                  className={SOCIAL_LINK_CLASSES}
                >
                  <IconInstagram size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="polygon bg-primary absolute right-26.25 bottom-0 z-20 hidden h-14 w-[120vw] -scale-y-100 overflow-hidden lg:-left-50 lg:block lg:w-[49vw] xl:-left-60"
      />
    </section>
  )
}
