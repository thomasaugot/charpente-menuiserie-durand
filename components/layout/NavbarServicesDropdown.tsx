"use client"

import { useState } from "react"
import { IconChevronDown } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { ALL_SERVICES_LINK, servicesSubmenu } from "@/constants/navigation.constants"

interface NavbarServicesDropdownProps {
  // Text of the link ("Nos Services")
  label: string
  isActive: boolean
  // Classes of a navbar link in its active / inactive look (shared with the other links)
  linkClassName: string
}

// "Services" entry of the desktop navbar: opens the /services page, and on hover or
// keyboard focus opens a panel listing every service page (two columns), as on the old site.
// The panel opens in CSS: on hover, or while a link inside holds KEYBOARD focus
// (has-focus-visible). Plain focus-within is not used: a mouse click also focuses the link,
// which kept the panel open after the pointer had left until the visitor clicked elsewhere.
// After a service is clicked, the pointer is
// still over it and the link keeps the focus, so CSS alone would leave it open: `isDismissed`
// forces it shut (and the link is blurred) until the pointer leaves the entry.
export function NavbarServicesDropdown({ label, isActive, linkClassName }: NavbarServicesDropdownProps) {
  const [isDismissed, setIsDismissed] = useState(false)

  const closeAfterClick = () => {
    setIsDismissed(true)
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
  }

  return (
    <div className="group relative" onPointerLeave={() => setIsDismissed(false)}>
      <TransitionLink
        href={ALL_SERVICES_LINK.href}
        aria-current={isActive ? "page" : undefined}
        aria-haspopup="true"
        className={linkClassName}
      >
        <span className="inline-flex items-center gap-1.5">
          {label}
          <IconChevronDown
            className={`size-3 transition-transform duration-200 ${isDismissed ? "" : "group-has-[:focus-visible]:rotate-180 group-hover:rotate-180"}`}
          />
        </span>
      </TransitionLink>

      {/* Panel: hidden until the group is hovered or holds the keyboard focus */}
      <div
        className={`invisible absolute top-full -left-24 pt-4 opacity-0 transition-[opacity,visibility] duration-200 ${isDismissed ? "" : "group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100 group-hover:visible group-hover:opacity-100"}`}
      >
        <div className="bg-paper/95 border-border w-125 rounded-lg border p-4 shadow-lg backdrop-blur-md">
          <ul className="grid grid-cols-2 gap-2">
            {servicesSubmenu.map((service) => (
              <li key={service.slug}>
                <TransitionLink
                  href={`/services/${service.slug}`}
                  onClick={closeAfterClick}
                  className="keyboard-focus-ring text-body text-text hover:bg-surface-2 hover:text-primary-text block rounded p-3 transition-colors duration-200"
                >
                  {service.title}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
