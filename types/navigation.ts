// A navbar link that scrolls to a section of the home page.
export interface NavItem {
  id: number
  text: string
  // Id of the section element on the home page (without the "#")
  target: string
  // A page of its own instead of a home section (e.g. "/realisations"): the link goes there
  href?: string
  // true for the entry that also opens the list of service pages (desktop panel, mobile sub-list)
  hasSubmenu?: boolean
}

// An entry of the "Services" dropdown, linking to /services/<slug>.
export interface ServiceSubmenuItem {
  slug: string
  title: string
}
