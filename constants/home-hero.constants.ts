// Fixed content and settings of the home page hero (components/pages/home/HomeHero.tsx).
// The component only renders: every text, href and timing it shows lives here.

// Quiet line above the title: the firm and where it is
export const HERO_FIRM_LINE = "Charpente Menuiserie Durand, à Missillac"

// The h1 (the ONE h1 of the home page): what the firm does
export const HERO_TITLE = "Charpente, menuiserie et ossature bois"

// The two parts of the title as drawn: the first word in orange, the rest in white (the
// look of the old site's "Charpente Menuiserie Durand"). Screen readers read HERO_TITLE.
export const HERO_TITLE_ACCENT = "Charpente,"
// The title is set on two fixed lines: "Charpente, menuiserie" / "et ossature bois".
export const HERO_TITLE_LINE_1_REST = "menuiserie"
export const HERO_TITLE_LINE_2 = "et ossature bois"

// The short paragraph under the title: what, where, and the two reassurances
export const HERO_INTRO =
  "Charpentes, extensions, terrasses et menuiseries sur mesure, posées par notre équipe en Loire-Atlantique. Devis gratuit, assurance décennale."

// The two actions: see the services (primary; the quote is already offered by the navbar), or
// call straight away (secondary, this label + the number). Same label as the "Qui
// sommes-nous ?" button: one label per intent on the page. #about is the services section.
export const HERO_SERVICES_ACTION = { label: "Découvrir nos services", href: "/#about" }
export const HERO_CALL_LABEL = "Appeler le"

// The photo: a real job of the firm (the truss seen from under the ridge).
// sizes: the photo fills the whole screen width.
export const HERO_PHOTO = {
  src: "/assets/images/home/hero-charpente.webp",
  alt: "Charpente traditionnelle en bois posée par Charpente Menuiserie Durand, vue de l'intérieur sous le faîtage",
  sizes: "100vw",
  quality: 85,
}

