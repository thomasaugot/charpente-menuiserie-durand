// Copy of the site footer (components/layout/Footer.tsx)

export const FOOTER_ABOUT =
  "Artisan charpentier et menuisier en Loire-Atlantique, spécialisé dans la charpente traditionnelle, industrielle et les menuiseries sur mesure."

export const FOOTER_TITLES = {
  contact: "Contact",
  social: "Suivez-nous",
  services: "Nos services",
  navigation: "Navigation",
  hours: "Horaires d'ouverture",
  zone: "Zone d'intervention",
}

// Opening hours as the footer groups them (same hours as constants/contact.constants.ts HOURS)
export const FOOTER_HOURS = [
  { days: "Lundi - Vendredi", time: "8h00 - 18h30", open: true },
  { days: "Samedi - Dimanche", time: "Fermé", open: false },
]

// Area served: the local pages (/charpentier/<slug>), linked from every page of the site
// so search engines find them. Labels are the place names.


export const FOOTER_LEGAL_LINKS = [
  { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
  { label: "Conditions générales d'utilisation", href: "/conditions-generales-utilisation" },
]

// "© 2020-<this year> Sarl ... Site développé par Thomas Augot."
export const FOOTER_COPYRIGHT_START_YEAR = 2020
export const FOOTER_CREDIT = {
  label: "Site développé par",
  name: "Thomas Augot",
  href: "https://www.helloimtom.dev/fr",
}

// One short line under "Zone d'intervention" (the owner's zone, Dec 2026: about one hour
// around Missillac, from the Saint-Nazaire peninsula to Vannes)
export const FOOTER_ZONE_SENTENCE = "Toute la Loire-Atlantique et le Morbihan."
