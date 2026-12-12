"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { MenuToggle } from "@/components/layout/MenuToggle"
import { SectionLink } from "@/components/layout/SectionLink"
import { IconFacebook, IconInstagram, IconPhone } from "@/components/ui/Icons"
import { Modal } from "@/components/ui/Modal"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { PHONE_DISPLAY, PHONE_RAW, SOCIAL } from "@/constants/contact.constants"
import { navItems, servicesSubmenu } from "@/constants/navigation.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initMenuReveal } from "@/utils/animations/menu-reveal"

// id of the dialog, referenced by aria-controls on the toggle buttons
const MENU_ID = "mobile-menu"

// Width from which the desktop navbar replaces this menu (Tailwind `lg`)
const DESKTOP_QUERY = "(min-width: 1024px)"

// Look of a numbered row of the menu
const ROW_CLASSES = "group border-paper/70 flex w-full items-center gap-4 border-b py-4"

// Colour of a row title / its arrow, depending on whether the row is the current one
const TITLE_ACTIVE = "text-primary"
const TITLE_INACTIVE = "text-text/95 group-hover:text-primary"
const ARROW_INACTIVE = "text-text/45 group-hover:translate-x-1 group-hover:text-primary"

interface MobileMenuProps {
  // Id of the home section on screen
  activeSection: string
}

// Menu of phones and tablets: a round button opens a full-screen dialog holding the numbered
// links, the quote button, the phone number and the social links. It must stay inside the
// window at any width: the dialog is exactly the viewport and its content shrinks to fit.
export function MobileMenu({ activeSection }: MobileMenuProps) {
  const { preference } = useMotionPreference()
  const [isOpen, setIsOpen] = useState(false)
  // true from the opening until the closing fade is over (the dialog keeps its content on
  // screen while it fades out, so the rows must not be hidden again the moment isOpen flips)
  const [contentShown, setContentShown] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)

  const openMenu = () => {
    setContentShown(true)
    setIsOpen(true)
  }

  const closeMenu = () => {
    setIsOpen(false)
    setServicesOpen(false)
  }

  // The panel and its rows animate in each time the menu opens
  const rootRef = useGSAPAnimations<HTMLDivElement>(
    () => ({ critical: contentShown ? [(root) => initMenuReveal(root, preference === "reduced")] : [] }),
    [contentShown, preference],
  )

  // Growing the window past lg while the menu is open: close it, the desktop navbar takes over
  // (a modal <dialog> hidden by CSS would otherwise keep the page inert)
  useEffect(() => {
    if (!isOpen) return
    const media = window.matchMedia(DESKTOP_QUERY)
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false)
        setServicesOpen(false)
      }
    }
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [isOpen])

  return (
    <>
      <div className="lg:hidden">
        <MenuToggle isOpen={false} onToggle={openMenu} controlsId={MENU_ID} />
      </div>

      <Modal
        id={MENU_ID}
        isOpen={isOpen}
        onClose={closeMenu}
        // Closing: fade out while drifting 12px up, the mirror of the opening
        exitOffsetY={-12}
        onClosed={() => setContentShown(false)}
        title="Navigation"
        className="bg-paper/75 backdrop-blur-xl lg:hidden"
      >
        {/* Same button, same spot, now closing the menu */}
        <MenuToggle isOpen onToggle={closeMenu} controlsId={MENU_ID} />

        <div ref={rootRef} className="invisible flex min-h-0 flex-1 flex-col">
          <div className="border-paper/70 flex items-center border-b px-8 pt-6 pb-5">
            <Image src="/assets/images/logo.png" alt="Charpente Menuiserie Durand" width={48} height={48} />
          </div>

          <nav aria-label="Navigation principale" className="flex min-h-0 flex-1 flex-col justify-center overflow-y-auto px-8">
            <ul className="flex flex-col">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.target
                const number = String(index + 1).padStart(2, "0")

                if (item.text === "Services") {
                  return (
                    <li key={item.id} data-anim="menu-item" className="invisible">
                      <button
                        type="button"
                        onClick={() => setServicesOpen((previous) => !previous)}
                        aria-expanded={servicesOpen}
                        aria-controls="mobile-services-list"
                        className={`keyboard-focus-ring ${ROW_CLASSES}`}
                      >
                        <span className="text-body-sm font-mono text-text/55 w-6 shrink-0 select-none">{number}</span>
                        <span
                          className={`text-heading font-display transition-colors duration-200 ${servicesOpen ? TITLE_ACTIVE : TITLE_INACTIVE}`}
                        >
                          {item.text}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`text-body ml-auto transition-all duration-200 ${
                            servicesOpen ? "text-primary rotate-90" : ARROW_INACTIVE
                          }`}
                        >
                          →
                        </span>
                      </button>

                      {/* Sub-list: opens by growing from 0 to its natural height */}
                      <div
                        id="mobile-services-list"
                        inert={!servicesOpen}
                        className={`border-paper/70 grid transition-[grid-template-rows,opacity] duration-200 ${
                          servicesOpen ? "grid-rows-[1fr] border-b opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <ul className="overflow-hidden">
                          {servicesSubmenu.map((service) => (
                            <li key={service.slug}>
                              <TransitionLink
                                href={`/services/${service.slug}`}
                                onClick={closeMenu}
                                className="keyboard-focus-ring text-body font-display text-text/80 hover:text-primary block py-2.5 pr-2 pl-10 transition-colors duration-200"
                              >
                                {service.title}
                              </TransitionLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  )
                }

                return (
                  <li key={item.id} data-anim="menu-item" className="invisible">
                    <SectionLink
                      target={item.target}
                      onNavigate={closeMenu}
                      aria-current={isActive ? "location" : undefined}
                      className={ROW_CLASSES}
                    >
                      <span className="text-body-sm font-mono text-text/55 w-6 shrink-0 select-none">{number}</span>
                      <span
                        className={`text-heading font-display transition-colors duration-200 ${isActive ? TITLE_ACTIVE : TITLE_INACTIVE}`}
                      >
                        {item.text}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`text-body ml-auto transition-all duration-200 ${
                          isActive ? "text-primary" : ARROW_INACTIVE
                        }`}
                      >
                        →
                      </span>
                    </SectionLink>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Quote button, phone and social links */}
          <div data-anim="menu-footer" className="border-paper/70 invisible flex flex-col gap-3 border-t px-8 pt-5 pb-10">
            <SectionLink
              target="contact"
              onNavigate={closeMenu}
              className="bg-primary text-on-primary text-button font-display rounded-full py-4 text-center transition-transform active:scale-95"
            >
              Demander un Devis
            </SectionLink>
            <div className="flex items-center justify-center gap-3">
              <a
                href={`tel:${PHONE_RAW}`}
                className="keyboard-focus-ring text-body-sm font-display text-text/85 hover:text-primary flex items-center gap-2 py-2 transition-colors duration-200"
              >
                <IconPhone size={13} className="text-primary" />
                {PHONE_DISPLAY}
              </a>
              <span aria-hidden="true" className="bg-text/20 h-4 w-px" />
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook (s'ouvre dans un nouvel onglet)"
                className="keyboard-focus-ring text-text/65 hover:text-primary p-3 transition-colors duration-200"
              >
                <IconFacebook size={22} />
              </a>
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram (s'ouvre dans un nouvel onglet)"
                className="keyboard-focus-ring text-text/65 hover:text-primary p-3 transition-colors duration-200"
              >
                <IconInstagram size={22} />
              </a>
            </div>
          </div>
        </div>
      </Modal>
    </>
  )
}
