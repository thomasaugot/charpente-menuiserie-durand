"use client"

import { SectionLink } from "@/components/layout/SectionLink"
import { IconChevronDown } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { servicesSubmenu } from "@/constants/navigation.constants"

interface NavbarServicesDropdownProps {
  // Id of the home section the "Services" link scrolls to
  target: string
  isActive: boolean
  // Classes of a navbar link in its active / inactive look (shared with the other links)
  linkClassName: string
}

// "Services" entry of the desktop navbar: scrolls to the services section, and on hover or
// keyboard focus opens a panel listing every service page (two columns).
export function NavbarServicesDropdown({ target, isActive, linkClassName }: NavbarServicesDropdownProps) {
  return (
    <div className="group relative">
      <SectionLink
        target={target}
        aria-current={isActive ? "location" : undefined}
        aria-haspopup="true"
        className={linkClassName}
      >
        <span className="inline-flex items-center gap-1.5">
          Services
          <IconChevronDown size={14} className="transition-transform duration-200 group-focus-within:rotate-180 group-hover:rotate-180" />
        </span>
      </SectionLink>

      {/* Panel: hidden until the group is hovered or holds the keyboard focus */}
      <div className="invisible absolute top-full left-1/2 -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <div className="border-paper/35 bg-paper/90 shadow-menu w-140 rounded-2xl border p-4 backdrop-blur-xl">
          <p className="text-label font-display text-text/60 px-2 pb-2">Tous nos services</p>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-1">
            {servicesSubmenu.map((service) => (
              <li key={service.slug}>
                <TransitionLink
                  href={`/services/${service.slug}`}
                  className="keyboard-focus-ring text-body-sm font-display text-text/90 hover:bg-primary/10 hover:text-primary block rounded-xl px-3 py-2 transition-colors duration-200"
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
