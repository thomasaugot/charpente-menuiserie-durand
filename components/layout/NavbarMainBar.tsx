import Image from "next/image"
import { MobileMenu } from "@/components/layout/MobileMenu"
import { NavbarServicesDropdown } from "@/components/layout/NavbarServicesDropdown"
import { SectionLink } from "@/components/layout/SectionLink"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { IconArrowRight } from "@/components/ui/Icons"
import { BUTTON_VARIANT_CLASSES } from "@/constants/button-styles.constants"
import { NAV_LABELS, navItems } from "@/constants/navigation.constants"
import { LOGO, LOGO_TOP_LABEL, QUOTE_ACTION } from "@/constants/site.constants"

interface NavbarMainBarProps {
  // Id of the home section on screen: its link turns orange
  activeSection: string
}

// Look of one navbar link: dark text, orange when it is the current section or hovered
const LINK_BASE_CLASSES = "text-button flex items-center gap-1 px-3 py-2 transition-colors duration-200"
const LINK_ACTIVE_CLASSES = "text-primary-text"
const LINK_INACTIVE_CLASSES = "text-text hover:text-primary-text"

// The frosted glass bar of the old site: logo on the left, the links and the quote button
// from lg, the hamburger (and its full-screen menu) below lg.
export function NavbarMainBar({ activeSection }: NavbarMainBarProps) {
  return (
    <div className="bg-paper/15 border-paper/30 border-b px-6 backdrop-blur-md lg:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between py-4">
        {/* Logo: back to the top of the home page */}
        <SectionLink target="home" aria-label={LOGO_TOP_LABEL} className="shrink-0">
          <Image src={LOGO.src} alt="" width={LOGO.width} height={LOGO.height} priority className="h-14 w-auto" />
        </SectionLink>

        <nav aria-label={NAV_LABELS.mainNav} className="relative hidden items-center gap-8 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.target
            const linkClassName = `${LINK_BASE_CLASSES} ${isActive ? LINK_ACTIVE_CLASSES : LINK_INACTIVE_CLASSES}`

            if (item.hasSubmenu) {
              return (
                <NavbarServicesDropdown
                  key={item.id}
                  label={item.text}
                  isActive={isActive}
                  linkClassName={linkClassName}
                />
              )
            }
            // An entry with a page of its own ("Nos Réalisations")
            if (item.href) {
              return (
                <TransitionLink
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`keyboard-focus-ring ${linkClassName}`}
                >
                  {item.text}
                </TransitionLink>
              )
            }
            return (
              <SectionLink
                key={item.id}
                target={item.target}
                aria-current={isActive ? "page" : undefined}
                className={linkClassName}
              >
                {item.text}
              </SectionLink>
            )
          })}
        </nav>

        {/* Quote button, from lg */}
        <TransitionLink
          href={QUOTE_ACTION.href}
          className={`keyboard-focus-ring group hidden items-center px-6 py-3 shadow-lg lg:inline-flex ${BUTTON_VARIANT_CLASSES.filled}`}
        >
          {QUOTE_ACTION.label}
          <IconArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
        </TransitionLink>

        {/* Hamburger and full-screen menu, below lg */}
        <MobileMenu activeSection={activeSection} />
      </div>
    </div>
  )
}
