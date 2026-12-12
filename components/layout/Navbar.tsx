"use client"

import { usePathname } from "next/navigation"
import { DesktopNavbar } from "@/components/layout/DesktopNavbar"
import { MobileMenu } from "@/components/layout/MobileMenu"
import { navItems } from "@/constants/navigation.constants"
import { useActiveSection } from "@/hooks/useActiveSection"

// Ids of the home page sections, in page order (the "Services" entry targets "about")
const SECTION_IDS = navItems.map((item) => item.target)

// The site navigation. Its links scroll to sections of the HOME page, so it only exists
// there: on every other page it renders nothing (the logo pinned at the top-left of the
// layout and the page's own back link take over). A sibling of PageShell, never inside it.
export function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const { activeSection, scrolled } = useActiveSection(SECTION_IDS, isHome)

  if (!isHome) return null

  return (
    <header aria-label="En-tête du site">
      <DesktopNavbar activeSection={activeSection} scrolled={scrolled} />
      <MobileMenu activeSection={activeSection} />
    </header>
  )
}
