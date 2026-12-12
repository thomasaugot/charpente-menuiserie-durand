"use client"

import { usePathname } from "next/navigation"
import { NavbarMainBar } from "@/components/layout/NavbarMainBar"
import { NavbarTopBar } from "@/components/layout/NavbarTopBar"
import { NAV_LABELS, NAV_SECTION_IDS, SITE_HEADER_ID, navItems } from "@/constants/navigation.constants"
import { useActiveSection } from "@/hooks/useActiveSection"
import { useNavbarHideOnScroll } from "@/hooks/useNavbarHideOnScroll"
import { isHomePath } from "@/utils/path"

// The site navigation, on EVERY page, the layout of the old site (cmdurand-2.0): a dark top
// bar (phone, place, hours, Facebook; from md) above a frosted glass bar (logo, links,
// quote button; the hamburger below lg). The whole header slides away while scrolling down
// and comes back on scroll up (useNavbarHideOnScroll).
// Its links point to sections of the HOME page (SectionLink handles the other pages).
// A sibling of PageShell, never inside it.
export function Navbar() {
  const pathname = usePathname()
  const isHome = isHomePath(pathname)
  const { activeSection: homeSection } = useActiveSection(NAV_SECTION_IDS, isHome)
  // On a page of its own ("/realisations"), its entry is the active one
  const pageItem = navItems.find((item) => item.href && pathname.startsWith(item.href))
  const activeSection = pageItem ? pageItem.target : homeSection
  useNavbarHideOnScroll()

  return (
    <header id={SITE_HEADER_ID} aria-label={NAV_LABELS.header} className="z-nav fixed inset-x-0 top-0">
      <NavbarTopBar />
      <NavbarMainBar activeSection={activeSection} />
    </header>
  )
}
