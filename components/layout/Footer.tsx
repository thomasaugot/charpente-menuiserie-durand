"use client"

import { IconLocation, IconMail } from "@/components/ui/Icons"
import { MotionToggle } from "@/components/ui/MotionToggle"
import { PhoneLink } from "@/components/ui/PhoneLink"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { ADDRESS, EMAIL } from "@/constants/contact.constants"
import {
  FOOTER_COPYRIGHT_START_YEAR,
  FOOTER_CREDIT,
  FOOTER_HOURS,
  FOOTER_LEGAL_LINKS,
  FOOTER_TITLES,
  FOOTER_ZONE_SENTENCE,
} from "@/constants/footer.constants"
import { FOOTER_AREA_PAGES } from "@/constants/area-pages.constants"
import { NAV_LABELS, navItems } from "@/constants/navigation.constants"
import { FIRM_LEGAL_NAME, FIRM_NAME, NEW_TAB_NOTE } from "@/constants/site.constants"

// White headings of the Navigation / Hours / Zone columns
const COLUMN_TITLE_CLASSES = "text-card-title font-display text-paper mb-6"

// Footer links: white, orange on hover
const FOOTER_LINK_CLASSES = "keyboard-focus-ring font-display text-paper hover:text-primary-light transition-colors duration-300"

// Site footer, the same as the previous site (cmdurand-2.0), on the dark charcoal ground:
// - From lg, two halves. Left: the firm name in orange, then address, phone and email, each
//   with an orange icon. Right, in two columns: "Navigation" (the home page sections) and
//   "Horaires d'ouverture" (weekdays / weekend).
//   Under the hours, "Zone d'intervention": one sentence and the four main local pages.
// - Bottom: copyright and credit on the left, legal links on the right, plus the site's
//   reduced-motion switch (05-ANIMATIONS, layer 2).
// Differences from 2.0, on purpose: no divider lines (house rule: space only), every text at
// 16px or more, real links instead of clickable divs.
// `currentYear` comes from the Server Component layout (reading the clock in a client render is impure).
export function Footer({ currentYear }: { currentYear: number }) {
  return (
    <footer id="footer" className="bg-text text-paper relative px-6 py-12 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 grid grid-cols-1 gap-10 lg:mb-16 lg:grid-cols-2 lg:gap-16">
          {/* Contact */}
          <div data-anim="scroll-reveal-columns" className="invisible">
            <h2 className="text-heading-sm font-display text-primary-light mb-6">{FIRM_NAME}</h2>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-4">
                <IconLocation className="text-primary mt-1 size-5 shrink-0" />
                <address className="text-lead font-display text-paper">
                  {FIRM_LEGAL_NAME}
                  <br />
                  {ADDRESS.street}
                  <br />
                  {ADDRESS.zone}
                  <br />
                  {ADDRESS.city}
                </address>
              </div>
              <PhoneLink className="text-lead font-display text-paper hover:text-primary-light gap-4" iconClassName="size-4.5 text-primary" />
              <TransitionLink href={`mailto:${EMAIL}`} className={`${FOOTER_LINK_CLASSES} flex items-start gap-4`}>
                <IconMail className="text-primary mt-1 size-5 shrink-0" />
                <span className="text-lead text-inherit break-all md:break-normal">{EMAIL}</span>
              </TransitionLink>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {/* Navigation: the sections of the home page */}
            <nav data-anim="scroll-reveal-columns" aria-label={FOOTER_TITLES.navigation} className="invisible">
              <h3 className={COLUMN_TITLE_CLASSES}>{FOOTER_TITLES.navigation}</h3>
              <ul className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <TransitionLink href={item.href ?? `/#${item.target}`} className={`${FOOTER_LINK_CLASSES} text-lead`}>
                      {item.text}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Opening hours and area served */}
            <div data-anim="scroll-reveal-columns" className="invisible">
              <h3 className={COLUMN_TITLE_CLASSES}>{FOOTER_TITLES.hours}</h3>
              <dl className="flex flex-col gap-4">
                {FOOTER_HOURS.map(({ days, time, open }) => (
                  <div key={days} className="flex items-center justify-between gap-4">
                    <dt className="text-lead font-display text-paper/80">{days}</dt>
                    <dd className={`text-lead font-display ${open ? "text-paper font-semibold" : "text-paper/70"}`}>{time}</dd>
                  </div>
                ))}
              </dl>

              {/* Area served: one short sentence, then links to the four main local pages
                  (the same four as before). Each local page links to all the others in its
                  "Nos autres secteurs" list, so every town page stays reachable. */}
              <h3 className={`${COLUMN_TITLE_CLASSES} mt-10`}>{FOOTER_TITLES.zone}</h3>
              <p className="text-lead font-display text-paper/80 mb-4">{FOOTER_ZONE_SENTENCE}</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {FOOTER_AREA_PAGES.map((area) => (
                  <li key={area.slug}>
                    <TransitionLink href={`/charpentier/${area.slug}`} className={`${FOOTER_LINK_CLASSES} text-lead`}>
                      {area.name}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>


        {/* Bottom bar, set apart by space only */}
        <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
          <div>
            <p className="text-lead font-display text-paper mb-1">
              &copy; {FOOTER_COPYRIGHT_START_YEAR} - {currentYear} {FIRM_LEGAL_NAME}
            </p>
            <p className="text-lead font-display text-paper/70">
              {FOOTER_CREDIT.label}{" "}
              <TransitionLink
                href={FOOTER_CREDIT.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${FOOTER_CREDIT.name} ${NEW_TAB_NOTE}`}
                className="keyboard-focus-ring text-primary-light hover:underline"
              >
                {FOOTER_CREDIT.name}
              </TransitionLink>
            </p>
          </div>
          <MotionToggle />
          <nav aria-label={NAV_LABELS.legalNav} className="flex flex-col gap-3 md:flex-row md:gap-6">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <TransitionLink key={link.href} href={link.href} className={`${FOOTER_LINK_CLASSES} text-lead`}>
                {link.label}
              </TransitionLink>
            ))}
          </nav>
        </div>
      </div>

    </footer>
  )
}
