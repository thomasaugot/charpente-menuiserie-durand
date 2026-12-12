"use client"

import Image from "next/image"
import { MenuToggle } from "@/components/layout/MenuToggle"
import { SectionLink } from "@/components/layout/SectionLink"
import { Button } from "@/components/ui/Button"
import { IconArrowRight, IconChevronDown, IconFacebook, IconInstagram, IconLocation, IconPhone } from "@/components/ui/Icons"
import { Modal } from "@/components/ui/Modal"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { BUTTON_VARIANT_CLASSES } from "@/constants/button-styles.constants"
import { ADDRESS, PHONE_DISPLAY, PHONE_RAW, SOCIAL_NETWORKS } from "@/constants/contact.constants"
import {
  MOBILE_MENU_COPY,
  MOBILE_MENU_ID,
  MOBILE_SERVICES_LIST_ID,
  NAV_LABELS,
  navItems,
  ALL_SERVICES_LINK,
  servicesSubmenu,
} from "@/constants/navigation.constants"
import { FIRM_NAME, LOGO, NEW_TAB_NOTE, QUOTE_ACTION } from "@/constants/site.constants"
import { useMobileMenu } from "@/hooks/useMobileMenu"

interface MobileMenuProps {
  // Id of the home section on screen: its link turns orange
  activeSection: string
}

// Icon of each social network
const NETWORK_ICONS = { facebook: IconFacebook, instagram: IconInstagram }

// Look of a top-level row of the menu. Rows are separated by space only (house rule: no lines).
const ROW_CLASSES = "text-card-title flex w-full items-center justify-between py-2 transition-colors duration-200"

// The full-screen white menu of the old site, below lg: the hamburger opens a <dialog>
// (Modal) holding its own top row (logo + close), the links ("Nos Services" unfolds the
// service pages), a dark "Contact direct" card, an hours card and the quote button.
// useMobileMenu owns the state; this file only draws it.
export function MobileMenu({ activeSection }: MobileMenuProps) {
  const { isOpen, servicesOpen, openMenu, closeMenu, toggleServices, handleClosed } = useMobileMenu()

  return (
    <>
      <MenuToggle isOpen={false} onToggle={openMenu} controlsId={MOBILE_MENU_ID} />

      <Modal
        id={MOBILE_MENU_ID}
        isOpen={isOpen}
        onClose={closeMenu}
        exitOffsetY={-12}
        onClosed={handleClosed}
        title={NAV_LABELS.menuDialog}
        className="bg-paper lg:hidden"
      >
        {/* Top row: same height and spots as the navbar, the close button where the hamburger was */}
        <div className="flex shrink-0 items-center justify-between px-6 py-4">
          <Image src={LOGO.src} alt={FIRM_NAME} width={LOGO.width} height={LOGO.height} className="h-14 w-auto" />
          <MenuToggle isOpen onToggle={closeMenu} controlsId={MOBILE_MENU_ID} />
        </div>

        {/* data-lenis-prevent: the menu is taller than a phone screen and scrolls itself (05-ANIMATIONS) */}
        <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto">
          <nav aria-label={NAV_LABELS.mainNav} className="px-6 py-8">
            <ul className="flex flex-col gap-4">
              {navItems.map((item) => {
                const isActive = activeSection === item.target

                if (item.hasSubmenu) {
                  return (
                    <li key={item.id}>
                      <Button
                        variant="bare"
                        size="none"
                        onClick={toggleServices}
                        aria-expanded={servicesOpen}
                        aria-controls={MOBILE_SERVICES_LIST_ID}
                        className={`${ROW_CLASSES} text-text hover:text-primary-text`}
                      >
                        {item.text}
                        <IconChevronDown
                          className={`size-4 shrink-0 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                        />
                      </Button>

                      {/* Service pages: unfold by growing from 0 to their natural height */}
                      <div
                        id={MOBILE_SERVICES_LIST_ID}
                        aria-hidden={!servicesOpen}
                        inert={!servicesOpen}
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                          servicesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="brick-bg mt-3 grid grid-cols-1 gap-3 rounded-lg p-4">
                            <li>
                              <TransitionLink
                                href={ALL_SERVICES_LINK.href}
                                onClick={closeMenu}
                                className="keyboard-focus-ring text-body font-display text-primary-text hover:bg-paper block rounded px-3 py-2 transition-colors duration-200"
                              >
                                {ALL_SERVICES_LINK.label}
                              </TransitionLink>
                            </li>
                            {servicesSubmenu.map((service) => (
                              <li key={service.slug}>
                                <TransitionLink
                                  href={`/services/${service.slug}`}
                                  onClick={closeMenu}
                                  className="keyboard-focus-ring text-body text-text hover:bg-paper hover:text-primary-text block rounded px-3 py-2 transition-colors duration-200"
                                >
                                  {service.title}
                                </TransitionLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </li>
                  )
                }

                // An entry with a page of its own ("Nos Réalisations")
                if (item.href) {
                  return (
                    <li key={item.id}>
                      <TransitionLink
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={isActive ? "page" : undefined}
                        className={`keyboard-focus-ring ${ROW_CLASSES} ${isActive ? "text-primary-text" : "text-text hover:text-primary-text"}`}
                      >
                        {item.text}
                      </TransitionLink>
                    </li>
                  )
                }

                return (
                  <li key={item.id}>
                    <SectionLink
                      target={item.target}
                      onNavigate={closeMenu}
                      aria-current={isActive ? "page" : undefined}
                      className={`${ROW_CLASSES} ${isActive ? "text-primary-text" : "text-text hover:text-primary-text"}`}
                    >
                      {item.text}
                    </SectionLink>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="mb-8 flex flex-col gap-4 px-6">
            {/* Direct contact: phone and address */}
            <div className="bg-text rounded-xl p-6">
              <p className="text-card-title-sm text-paper mb-4">{MOBILE_MENU_COPY.contactTitle}</p>
              <TransitionLink href={`tel:${PHONE_RAW}`} className="keyboard-focus-ring group mb-4 flex items-center gap-4">
                <span className="bg-primary text-on-primary rounded-full p-3 transition-transform duration-200 group-hover:scale-110">
                  <IconPhone className="size-4.5 shrink-0" />
                </span>
                <span>
                  <span className="text-card-title-sm text-paper block">{PHONE_DISPLAY}</span>
                  <span className="text-body-sm text-paper/75 block">{MOBILE_MENU_COPY.callNote}</span>
                </span>
              </TransitionLink>
              <div className="flex items-start gap-4">
                <span className="bg-primary text-on-primary rounded-full p-3">
                  <IconLocation className="size-4.5 shrink-0" />
                </span>
                <address className="text-list-title text-paper not-italic">
                  {ADDRESS.street}
                  <br />
                  {ADDRESS.city}
                </address>
              </div>
            </div>

            {/* Opening hours */}
            <div className="brick-bg rounded-xl p-6">
              <p className="text-card-title-sm text-text mb-4">{MOBILE_MENU_COPY.hoursTitle}</p>
              <dl className="flex flex-col gap-2">
                <div className="flex justify-between">
                  <dt className="text-body text-text-muted">{MOBILE_MENU_COPY.weekdays}</dt>
                  <dd className="text-list-title text-text">{MOBILE_MENU_COPY.weekdayHours}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-body text-text-muted">{MOBILE_MENU_COPY.weekend}</dt>
                  <dd className="text-body text-text-subtle">{MOBILE_MENU_COPY.closed}</dd>
                </div>
              </dl>
            </div>

            {/* Social networks: the top bar holding them is hidden on phones */}
            <div className="flex gap-3">
              {SOCIAL_NETWORKS.map((network) => {
                const Icon = NETWORK_ICONS[network.key]
                return (
                  <TransitionLink
                    key={network.key}
                    href={network.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${network.label} ${NEW_TAB_NOTE}`}
                    className="keyboard-focus-ring bg-primary text-on-primary hover:bg-primary-hover text-button font-display flex items-center gap-3 px-5 py-3 transition-colors duration-200"
                  >
                    <Icon className="size-5 shrink-0" />
                    {network.label}
                  </TransitionLink>
                )
              })}
            </div>
          </div>

          {/* Quote button */}
          <div className="px-6 pb-8">
            <TransitionLink
              href={QUOTE_ACTION.href}
              onClick={closeMenu}
              className={`keyboard-focus-ring group flex w-full items-center justify-center py-4 shadow-lg ${BUTTON_VARIANT_CLASSES.filled}`}
            >
              {QUOTE_ACTION.label}
              <IconArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </TransitionLink>
          </div>
        </div>
      </Modal>
    </>
  )
}
