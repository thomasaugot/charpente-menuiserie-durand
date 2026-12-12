import type { NavItem, ServiceSubmenuItem } from "@/types/navigation"

// Navbar anchors on the home page: `target` is the id of the section to scroll to.
export const navItems: NavItem[] = [
  { id: 1, text: "Accueil",          target: "home" },
  { id: 2, text: "Nos Services",     target: "about", href: "/services", hasSubmenu: true },
  { id: 3, text: "Nos Réalisations", target: "realisations", href: "/realisations" },
  { id: 4, text: "Contactez-nous",   target: "contact-page", href: "/contact" },
];

// Entries of the "Services" dropdown: each links to /services/<slug>.
export const servicesSubmenu: ServiceSubmenuItem[] = [
  { slug: "charpente-traditionelle",      title: "Charpente traditionnelle" },
  { slug: "charpente-industrielle",       title: "Charpente industrielle" },
  { slug: "extension-ou-maison-ossature", title: "Extension / maison ossature" },
  { slug: "preau",                        title: "Préau" },
  { slug: "carport",                      title: "Carport" },
  { slug: "terrasse",                     title: "Terrasse" },
  { slug: "amenagement-des-combles",      title: "Aménagement des combles" },
  { slug: "menuiserie-exterieure",        title: "Menuiserie extérieure" },
  { slug: "bardage",                      title: "Bardage" },
  { slug: "solivage-porteur",             title: "Solivage porteur" },
  { slug: "menuiserie-generale",          title: "Menuiserie générale" },
];

// Ids of the home page sections, in page order: the navbar highlights the one on screen.
// Entries with a page of their own are left out, except "Nos Services": it has the /services
// page AND a section on the home page, so it still lights up while that section is on screen.
export const NAV_SECTION_IDS = navItems.filter((item) => !item.href || item.hasSubmenu).map((item) => item.target)

// First entry of the services lists (desktop panel, mobile sub-list): the page of all services
export const ALL_SERVICES_LINK = { label: "Tous nos services", href: "/services" }

// Ids linking the menu buttons to what they open (aria-controls)
export const MOBILE_MENU_ID = "mobile-menu"
export const MOBILE_SERVICES_LIST_ID = "mobile-services-list"

// Accessible names and small labels of the navigation
export const NAV_LABELS = {
  header: "En-tête du site",
  mainNav: "Navigation principale",
  legalNav: "Informations légales",
  call: "Appeler",
  openMenu: "Ouvrir le menu",
  closeMenu: "Fermer le menu",
  // Name of the mobile menu dialog for screen readers
  menuDialog: "Navigation",
}

// Dark strip above the navbar from md (the old site's top bar)
export const NAV_TOP_BAR = {
  location: "Missillac, Loire-Atlantique",
  hours: "Lun-Ven : 8h00 - 18h30",
  follow: "Suivez-nous",
}

// Cards of the full-screen mobile menu
export const MOBILE_MENU_COPY = {
  contactTitle: "Contact direct",
  callNote: "Appel direct",
  hoursTitle: "Horaires",
  weekdays: "Lun - Ven",
  weekdayHours: "8h - 18h30",
  weekend: "Week-end",
  closed: "Fermé",
}

// id of the fixed <header>: the hide-on-scroll hook finds it by this id (no ref)
export const SITE_HEADER_ID = "site-header"

// Scrolled past this many pixels, scrolling down hides the navbar
export const NAVBAR_HIDE_AFTER_PX = 100

// Links TransitionLink leaves entirely to the browser: external sites, e-mail and phone
export const EXTERNAL_LINK_PATTERN = /^(https?:|mailto:|tel:)/
