import type { Address, OpeningHours, SocialLinks } from "@/types/contact"

// Company contact details: single source of truth for the navbar, footer,
// contact section and service pages.

// Phone number in international format, used in tel: links.
export const PHONE_RAW = "+33676508551";
export const PHONE_DISPLAY = "+33 6 76 50 85 51";
export const EMAIL = "charpente.menuiserie.durand@gmail.com";

// Postal address of the workshop.
export const ADDRESS: Address = {
  // \u00a0 keeps "7 A" together when the line wraps
  street: "7\u00a0A Impasse de la Brière",
  zone: "Z.A. La Pommeraie",
  city: "44780 Missillac",
  full: "7\u00a0A Impasse de la Brière, Z.A. La Pommeraie, 44780 Missillac",
};

// Opening hours, grouped (weekdays / weekend). One time format on the whole site: "8h00 - 18h30".
export const HOURS: OpeningHours[] = [
  { day: "Lundi - Vendredi",  time: "8h00 - 18h30" },
  { day: "Samedi - Dimanche", time: "Fermé" },
];

// Social network pages.
export const SOCIAL: SocialLinks = {
  facebook:  "https://www.facebook.com/profile.php?id=100063695462775",
  instagram: "https://www.instagram.com/charpentemenuiseriedurand/",
};

// Google Business reviews page, opened by the "Donnez votre avis" widget of the testimonials.
// Stable place link built from the CID of the Google Business listing of the company
// (the old search-result URL carried session parameters and could stop working).
// Average rating of the Google Business listing (checked on Google Maps, Dec 2026).
// Update it here if it changes: the home hero shows it.
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=1188859286864611050";

// Reassurance lines approved by the owner (free quote, ten-year insurance). Nothing else may
// be promised here (no delays, zones or prices): every page shows these exact words.
export const REASSURANCE = {
  // Contact section, above the submit button
  contactQuote: "Devis gratuit, sans engagement.",
  contactInsurance: "Entreprise couverte par l'assurance décennale.",
  // Service pages, next to the quote button and the phone number
  quote: "Devis gratuit",
  insurance: "Assurance décennale",
} as const;

// Copy of the contact section of the home page (components/pages/home/HomeContact.tsx)
export const CONTACT_SECTION = {
  eyebrow: "Contactez-nous",
  title: "Un projet en tête ? Parlons-en !",
  lead: "Obtenez un devis gratuit et personnalisé pour votre projet",
  hoursTitle: "Horaires",
  phoneSentence: "Nous sommes également joignables par téléphone au :",
  formTitle: "Besoin d'un renseignement\u00a0? Laissez-nous un message\u00a0!",
  // Dark panel next to the form
  infoTitle: "Nous joindre",
  emailLabel: "Email",
  addressLabel: "Atelier",
  phoneLabel: "Téléphone",
  // Area of work, from the "Qui sommes-nous ?" copy
  zoneLabel: "Zone d'intervention",
  zone: "Autour de Missillac et Pontchâteau, jusqu'à Nantes et dans toute la Loire-Atlantique",
}

// Search-engine and share-card copy of the /contact page
export const CONTACT_METADATA = {
  title: "Contact et devis gratuit | Charpente Menuiserie Durand, Missillac",
  description:
    "Contactez Charpente Menuiserie Durand à Missillac (44) : téléphone, email, adresse de l'atelier et formulaire de demande de devis gratuit.",
  path: "/contact",
}

// The two social networks, in display order, with their accessible names
export const SOCIAL_NETWORKS = [
  { key: "facebook", label: "Facebook", href: SOCIAL.facebook },
  { key: "instagram", label: "Instagram", href: SOCIAL.instagram },
] as const
