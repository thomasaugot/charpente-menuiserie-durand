"use client"

import { IconFacebook, IconInstagram, IconLocation, IconMail, IconPhone } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { ADDRESS, EMAIL, PHONE_DISPLAY, PHONE_RAW, SOCIAL } from "@/constants/contact.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initScrollReveal } from "@/utils/animations/scroll-reveal"

// Style of the small orange headings of the footer columns
const COLUMN_TITLE_CLASSES = "text-label font-display text-primary"

// Style of the footer links: grey that turns white on hover
const FOOTER_LINK_CLASSES = "keyboard-focus-ring font-display text-paper/80 hover:text-paper transition-colors"

// Site footer: company identity, contact details, social links, legal links and credits.
// Its three columns fade up as the footer scrolls into view.
// `currentYear` comes from the Server Component layout: reading the clock during a client
// render would be impure (15-CHECKLIST N) and could differ between server and browser.
export function Footer({ currentYear }: { currentYear: number }) {
  const { preference } = useMotionPreference()
  const rootRef = useGSAPAnimations<HTMLElement>(
    () => ({
      critical: [(root) => initScrollReveal(root, preference === "reduced", { y: 20, duration: 0.5, stagger: 0.15 })],
    }),
    [preference],
  )

  return (
    <footer ref={rootRef} id="footer" className="bg-text text-paper relative overflow-hidden">
      <div aria-hidden="true" className="brick-texture pointer-events-none absolute inset-0 opacity-18" />

      <div className="relative z-10 mx-auto max-w-350 px-6 pt-14 pb-10 md:px-10 md:pt-16 md:pb-12 lg:px-16">
        <div className="mb-12 grid grid-cols-1 gap-10 md:mb-14 md:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:gap-14">
          {/* Company identity */}
          <div data-anim="scroll-reveal" className="invisible flex flex-col gap-5">
            <h2 className="text-subheading font-display text-primary">Charpente Menuiserie Durand</h2>
            <p className="text-body font-display text-paper/80">
              Artisan charpentier et menuisier en Loire-Atlantique, spécialisé dans la charpente traditionnelle,
              industrielle et les menuiseries sur mesure.
            </p>
          </div>

          {/* Contact */}
          <div data-anim="scroll-reveal" className="invisible flex flex-col gap-5">
            <h3 className={COLUMN_TITLE_CLASSES}>Contact</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <IconLocation size={17} className="text-primary mt-1 shrink-0" />
                <address className="text-body font-display text-paper/80 not-italic">
                  <p>Sarl Charpente Menuiserie Durand</p>
                  <p>{ADDRESS.street}</p>
                  <p>{ADDRESS.city}</p>
                </address>
              </div>
              <a href={`mailto:${EMAIL}`} className={`${FOOTER_LINK_CLASSES} flex items-center gap-3 text-left`}>
                <IconMail size={17} className="text-primary shrink-0" />
                <span className="text-body">{EMAIL}</span>
              </a>
              <a href={`tel:${PHONE_RAW}`} className={`${FOOTER_LINK_CLASSES} flex items-center gap-3 text-left`}>
                <IconPhone size={15} className="text-primary shrink-0" />
                <span className="text-body">{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Social */}
          <div data-anim="scroll-reveal" className="invisible flex flex-col gap-5">
            <h3 className={COLUMN_TITLE_CLASSES}>Suivez-nous</h3>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook (s'ouvre dans un nouvel onglet)"
              className={`${FOOTER_LINK_CLASSES} group inline-flex w-fit items-center gap-3`}
            >
              <span className="bg-paper/10 group-hover:bg-primary rounded-lg p-3 transition-colors duration-300">
                <IconFacebook size={22} className="text-paper" />
              </span>
              <span className="text-body">Facebook</span>
            </a>
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram (s'ouvre dans un nouvel onglet)"
              className={`${FOOTER_LINK_CLASSES} group inline-flex w-fit items-center gap-3`}
            >
              <span className="bg-paper/10 group-hover:bg-primary rounded-lg p-3 transition-colors duration-300">
                <IconInstagram size={22} className="text-paper" />
              </span>
              <span className="text-body">Instagram</span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-paper/10 flex flex-col items-center justify-between gap-4 border-t pt-6 md:pt-7 md:flex-row">
          <nav aria-label="Informations légales" className="flex flex-col gap-3 text-center md:flex-row md:gap-6">
            <TransitionLink href="/politique-de-confidentialite" className={`${FOOTER_LINK_CLASSES} text-body-sm`}>
              Politique de Confidentialité
            </TransitionLink>
            <TransitionLink href="/conditions-generales-utilisation" className={`${FOOTER_LINK_CLASSES} text-body-sm`}>
              Conditions Générales d&apos;Utilisation
            </TransitionLink>
          </nav>
          <p className="text-body-sm font-display text-paper/80 text-center">
            &copy; 2020 – {currentYear} Sarl Charpente Menuiserie Durand. Site développé par{" "}
            <a
              href="https://www.helloimtom.dev/fr"
              target="_blank"
              rel="noreferrer"
              className="keyboard-focus-ring hover:text-paper underline underline-offset-2 transition-colors"
            >
              Thomas Augot
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}
