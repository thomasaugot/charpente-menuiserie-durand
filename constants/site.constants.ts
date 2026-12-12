// Identity of the firm and the few labels shared by many components.
// Components never hold copy: they read it from here or from their section's constants file.

export const FIRM_NAME = "Charpente Menuiserie Durand"
export const FIRM_LEGAL_NAME = "Sarl Charpente Menuiserie Durand"

// The logo file and its REAL pixel size: next/image needs the true ratio (4074 x 1913),
// the displayed size is set by each component's classes (h-11 w-auto...).
export const LOGO = { src: "/assets/images/brand/logo-durand.png", width: 4074, height: 1913 }

// Accessible names of the links that carry only the logo
export const LOGO_HOME_LABEL = `${FIRM_NAME}, accueil`
export const LOGO_TOP_LABEL = `${FIRM_NAME}, haut de page`

// The quote request: ONE label for this intent everywhere on the site (navbar, hero, menu,
// service pages, legal pages, 404). It always leads to the contact section of the home page.
// Every "Demander un devis" goes to the /contact page (form + every way to reach the firm)
export const QUOTE_ACTION = { label: "Demander un devis", href: "/contact" }

// Back link at the top of the service and legal pages
export const BACK_HOME_ACTION = { label: "Retour à l'accueil", href: "/" }

// Added to the accessible name of every link that opens a new tab
export const NEW_TAB_NOTE = "(s'ouvre dans un nouvel onglet)"

// The rating stars are out of 5: one star icon per point (Google reviews are all 5 stars)
export const RATING_STARS = [1, 2, 3, 4, 5]

// First focusable element of every page (keyboard users jump straight to the content)
export const SKIP_LINK_LABEL = "Aller au contenu principal"
