"use client"

import { usePathname } from "next/navigation"
import { ButtonLink } from "@/components/ui/ButtonLink"
import { IconArrowRight, IconMail } from "@/components/ui/Icons"
import { PhoneLink } from "@/components/ui/PhoneLink"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { EMAIL } from "@/constants/contact.constants"
import { FOOTER_LEGAL_LINKS } from "@/constants/footer.constants"
import { LEGAL_ASIDE, LEGAL_KICKER } from "@/constants/legal.constants"
import { QUOTE_ACTION } from "@/constants/site.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { initScrollReveal, initScrollRevealColumns } from "@/utils/animations/scroll-reveal"
import { initStaggeredFadeUpDelayed } from "@/utils/animations/staggered-fade-up"
import type { LegalDocumentContent } from "@/types/legal"

// Client side of the two legal pages (terms of use, privacy policy), layered like /contact,
// /realisations and /services: kicker and h1 on a brick-wall band, then one white panel riding
// over the band's lower edge. In the panel, the document itself (intro, titled sections,
// closing note) at a reading width, and beside it a grey column with who to ask (email,
// phone, quote button) and a link to the other legal page.
export function LegalClient({ content }: { content: LegalDocumentContent }) {
  const pathname = usePathname()
  // The legal page(s) other than this one, for "Voir aussi"
  const otherLinks = FOOTER_LEGAL_LINKS.filter((link) => link.href !== pathname)

  // The page's animations: the header lines lift in, then the panel and the footer columns
  useGSAPAnimations(() => ({
    critical: [initStaggeredFadeUpDelayed],
    timeout: [initScrollReveal, initScrollRevealColumns],
  }))

  return (
    <section aria-labelledby="legal-title" className="bg-bg min-h-screen w-full">
      {/* Brick band: kicker + title */}
      <div className="brick-bg pt-below-navbar px-6 pb-32 lg:px-12 lg:pb-40">
        <div className="mx-auto max-w-7xl">
          <p data-anim="stagger-item" className="text-hero-subtitle text-primary-text invisible">
            {LEGAL_KICKER}
          </p>
          <h1
            id="legal-title"
            data-anim="stagger-item"
            className="text-hero-title text-text invisible mt-3 font-sans [word-spacing:-0.12em]"
          >
            {content.title}
          </h1>
        </div>
      </div>

      {/* White panel overlapping the band: the document, then the side column */}
      <div className="relative -mt-20 px-6 pb-24 lg:-mt-28 lg:px-12">
        <div data-anim="scroll-reveal" className="bg-paper shadow-raised invisible mx-auto grid max-w-7xl lg:grid-cols-12">
          <article className="p-8 md:p-12 lg:col-span-8">
            <div className="max-w-[65ch]">
              <p className="text-intro text-text">{content.intro}</p>

              {/* Sections separated by space only (house rule: no divider lines) */}
              <div className="mt-12 flex flex-col gap-10">
                {content.sections.map((section) => (
                  <div key={section.title}>
                    <h2 className="text-heading text-text mb-3">{section.title}</h2>
                    <p className="text-lead text-text-muted">{section.content}</p>
                  </div>
                ))}
              </div>

              <p className="text-lead text-text mt-12">{content.closing}</p>
            </div>
          </article>

          <aside aria-labelledby="legal-aside-title" className="bg-surface-2 flex flex-col gap-6 p-8 md:p-12 lg:col-span-4">
            <h2 id="legal-aside-title" className="text-card-title text-text">
              {LEGAL_ASIDE.title}
            </h2>
            <p className="text-body text-text-muted">{LEGAL_ASIDE.lead}</p>
            <TransitionLink
              href={`mailto:${EMAIL}`}
              className="keyboard-focus-ring text-body text-text hover:text-primary-text flex items-start gap-3 break-all transition-colors duration-200"
            >
              <IconMail className="text-primary mt-1 size-4 shrink-0" />
              {EMAIL}
            </TransitionLink>
            <PhoneLink className="text-body text-text hover:text-primary-text gap-3" iconClassName="size-4 text-primary" />
            <ButtonLink href={QUOTE_ACTION.href} className="font-display self-start shadow-lg">
              {QUOTE_ACTION.label}
            </ButtonLink>

            {otherLinks.length > 0 && (
              <div className="mt-6">
                <p className="text-card-title text-text">{LEGAL_ASIDE.otherTitle}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {otherLinks.map((link) => (
                    <li key={link.href}>
                      <TransitionLink
                        href={link.href}
                        className="keyboard-focus-ring text-body text-text hover:text-primary-text group inline-flex items-center gap-2 transition-colors duration-200"
                      >
                        {link.label}
                        <IconArrowRight className="text-primary size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                      </TransitionLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
