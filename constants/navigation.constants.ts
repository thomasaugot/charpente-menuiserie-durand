import type { NavItem, ServiceSubmenuItem } from "@/types/navigation"

// Navbar anchors on the home page: `target` is the id of the section to scroll to.
export const navItems: NavItem[] = [
  { id: 1, text: "Accueil",      target: "home" },
  { id: 2, text: "Services",     target: "about" },
  { id: 3, text: "Galerie",      target: "gallery" },
  { id: 4, text: "Témoignages",  target: "testimonials" },
  { id: 5, text: "Contact",      target: "contact" },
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
