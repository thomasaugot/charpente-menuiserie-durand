// A navbar link that scrolls to a section of the home page.
export interface NavItem {
  id: number
  text: string
  // Id of the section element on the home page (without the "#")
  target: string
}

// An entry of the "Services" dropdown, linking to /services/<slug>.
export interface ServiceSubmenuItem {
  slug: string
  title: string
}
