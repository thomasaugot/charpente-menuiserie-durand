"use client"

import Image from "next/image"
import { MenuToggle } from "@/components/layout/MenuToggle"
import { SectionLink } from "@/components/layout/SectionLink"
import { IconArrowRight, IconFacebook, IconInstagram } from "@/components/ui/Icons"
import { Modal } from "@/components/ui/Modal"
import { PhoneLink } from "@/components/ui/PhoneLink"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { BUTTON_VARIANT_CLASSES } from "@/constants/button-styles.constants"
import { ADDRESS, SOCIAL_NETWORKS } from "@/constants/contact.constants"
import { MOBILE_MENU_COPY, MOBILE_MENU_ID, NAV_LABELS, navItems, servicesSubmenu } from "@/constants/navigation.constants"
import { FIRM_NAME, LOGO, NEW_TAB_NOTE, QUOTE_ACTION } from "@/constants/site.constants"
import { useMobileMenu } from "@/hooks/useMobileMenu"

interface MobileMenuProps {
  // Id of the home section on screen: its link turns orange
  activeSection: string
}

// Icon of each social network
const NETWORK_ICONS = { facebook: IconFacebook, instagram: IconInstagram }

// The four main entries: big titles in the display face, like the page titles of the site
const MAIN_LINK_CLASSES = "keyboard-focus-ring text-title block py-1 font-sans [word-spacing:-0.12em] transition-colors duration-200"

// Full-screen menu below lg, in the site's own layering (the brick band and the white panel
// riding over its lower edge, as on /services, /realisations and /contact). Square corners,
// space instead of lines, one orange accent:
// - top row: logo + close, where the navbar's logo and hamburger are
// - brick band: the four main entries as big titles
// - white panel: every service page as a plain list, then the quote button and the phone
// - under the panel: hours, address and the two social networks as small quiet links
// useMobileMenu owns the open state; this file only draws it.
export function MobileMenu({ activeSection }: MobileMenuProps) {
  const { isOpen, openMenu, closeMenu } = useMobileMenu()

  return (
    <>
      <MenuToggle isOpen={false} onToggle={openMenu} controlsId={MOBILE_MENU_ID} />

      <Modal
        id={MOBILE_MENU_ID}
        isOpen={isOpen}
        onClose={closeMenu}
        exitOffsetY={-12}
        title={NAV_LABELS.menuDialog}
        className="bg-bg lg:hidden"
      >
        {/* data-lenis-prevent: the menu is taller than a phone screen and scrolls itself (05-ANIMATIONS) */}
        <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto">
          <div className="brick-bg px-6 pb-20">
            {/* Top row: same height and spots as the navbar, the close button where the hamburger was */}
            <div className="flex items-center justify-between py-4">
              <Image src={LOGO.src} alt={FIRM_NAME} width={LOGO.width} height={LOGO.height} className="h-14 w-auto" />
              <MenuToggle isOpen onToggle={closeMenu} controlsId={MOBILE_MENU_ID} />
            </div>

            <nav aria-label={NAV_LABELS.mainNav} className="mt-8">
              <ul className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive = activeSection === item.target
                  const colour = isActive ? "text-primary-text" : "text-text hover:text-primary-text"

                  // Entries with a page of their own (services, réalisations, contact)
                  if (item.href) {
                    return (
                      <li key={item.id}>
                        <TransitionLink
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={isActive ? "page" : undefined}
                          className={`${MAIN_LINK_CLASSES} ${colour}`}
                        >
                          {item.text}
                        </TransitionLink>
                      </li>
                    )
                  }

                  // "Accueil": a section of the home page
                  return (
                    <li key={item.id}>
                      <SectionLink
                        target={item.target}
                        onNavigate={closeMenu}
                        aria-current={isActive ? "page" : undefined}
                        className={`${MAIN_LINK_CLASSES} ${colour}`}
                      >
                        {item.text}
                      </SectionLink>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

          {/* White panel over the band's lower edge: the service pages, then the two actions */}
          <div className="relative -mt-12 px-6">
            <div className="bg-paper shadow-raised p-6">
              <ul aria-label={MOBILE_MENU_COPY.servicesTitle} className="flex flex-col">
                {servicesSubmenu.map((service) => (
                  <li key={service.slug}>
                    <TransitionLink
                      href={`/services/${service.slug}`}
                      onClick={closeMenu}
                      className="keyboard-focus-ring text-body text-text hover:text-primary-text group flex items-center justify-between gap-4 py-2.5 transition-colors duration-200"
                    >
                      {service.title}
                      <IconArrowRight className="text-primary size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                    </TransitionLink>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <TransitionLink
                  href={QUOTE_ACTION.href}
                  onClick={closeMenu}
                  className={`keyboard-focus-ring group flex w-full items-center justify-center gap-2 py-4 shadow-lg ${BUTTON_VARIANT_CLASSES.filled}`}
                >
                  {QUOTE_ACTION.label}
                  <IconArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </TransitionLink>
                <PhoneLink
                  className="text-button border-field-border bg-paper text-text hover:bg-surface-2 justify-center gap-3 border-2 py-4"
                  iconClassName="size-4 text-primary"
                />
              </div>
            </div>
          </div>

          {/* Practical details, quiet, under the panel */}
          <div className="flex flex-col gap-4 px-6 pt-8 pb-10">
            <p className="text-body text-text-muted">
              {MOBILE_MENU_COPY.weekdays} {MOBILE_MENU_COPY.weekdayHours}. {MOBILE_MENU_COPY.weekend} {MOBILE_MENU_COPY.closed.toLowerCase()}.
            </p>
            <address className="text-body text-text-muted not-italic">{ADDRESS.full}</address>
            <ul className="flex gap-6">
              {SOCIAL_NETWORKS.map((network) => {
                const Icon = NETWORK_ICONS[network.key]
                return (
                  <li key={network.key}>
                    <TransitionLink
                      href={network.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${network.label} ${NEW_TAB_NOTE}`}
                      className="keyboard-focus-ring text-body text-text hover:text-primary-text inline-flex items-center gap-2 transition-colors duration-200"
                    >
                      <Icon className="text-primary size-5 shrink-0" />
                      {network.label}
                    </TransitionLink>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Modal>
    </>
  )
}
