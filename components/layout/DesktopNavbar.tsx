"use client"

import Image from "next/image"
import { NavbarServicesDropdown } from "@/components/layout/NavbarServicesDropdown"
import { SectionLink } from "@/components/layout/SectionLink"
import { IconPhone } from "@/components/ui/Icons"
import { PHONE_RAW } from "@/constants/contact.constants"
import { navItems } from "@/constants/navigation.constants"

interface DesktopNavbarProps {
  // Id of the home section on screen: its link is highlighted
  activeSection: string
  // true once the page has been scrolled: the glass gets denser
  scrolled: boolean
}

// Look of one navbar link, active (filled orange pill) or not (text, orange on hover)
const LINK_BASE_CLASSES =
  "text-button font-display relative rounded-full px-5 py-2 select-none transition-all duration-200"
const LINK_ACTIVE_CLASSES = "bg-primary text-on-primary"
const LINK_INACTIVE_CLASSES = "text-text hover:text-primary hover:bg-primary/8"

// The floating pill navbar of large screens (hidden below lg, where the mobile menu takes over).
export function DesktopNavbar({ activeSection, scrolled }: DesktopNavbarProps) {
  return (
    <div className="pointer-events-none fixed top-5 z-nav hidden w-full justify-center lg:flex">
      <div
        className={`pointer-events-auto flex h-16 w-[min(1220px,calc(100%-2rem))] items-center gap-2 rounded-full border px-3 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ${
          scrolled
            ? "bg-paper/22 border-paper/30 shadow-glass backdrop-blur-xl"
            : "bg-paper/14 border-paper/20 shadow-glass-soft backdrop-blur-lg"
        }`}
      >
        {/* Logo: back to the top of the page */}
        <div className="flex w-52.5 shrink-0 items-center self-stretch pl-2">
          <SectionLink target="home" aria-label="Charpente Menuiserie Durand, haut de page" className="inline-flex h-full items-center">
            <Image src="/assets/images/logo.png" alt="" width={180} height={44} className="block h-11 w-auto" />
          </SectionLink>
        </div>

        <nav aria-label="Navigation principale" className="flex flex-1 items-center justify-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.target
            const linkClassName = `${LINK_BASE_CLASSES} ${isActive ? LINK_ACTIVE_CLASSES : LINK_INACTIVE_CLASSES}`

            if (item.text === "Services") {
              return (
                <NavbarServicesDropdown
                  key={item.id}
                  target={item.target}
                  isActive={isActive}
                  linkClassName={linkClassName}
                />
              )
            }
            return (
              <SectionLink
                key={item.id}
                target={item.target}
                aria-current={isActive ? "location" : undefined}
                className={linkClassName}
              >
                {item.text}
              </SectionLink>
            )
          })}
        </nav>

        {/* Quote + phone */}
        <div className="flex w-75 shrink-0 items-center justify-end gap-2 pr-1">
          <SectionLink
            target="contact"
            className="text-button font-display bg-primary text-on-primary hover:bg-primary-hover rounded-full px-6 py-2 transition-all duration-200 active:scale-95"
          >
            Demander un Devis
          </SectionLink>

          <a
            href={`tel:${PHONE_RAW}`}
            aria-label="Appeler"
            className="keyboard-focus-ring border-border text-text/70 hover:border-primary/40 hover:text-primary inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-200"
          >
            <IconPhone size={13} />
          </a>
        </div>
      </div>
    </div>
  )
}
