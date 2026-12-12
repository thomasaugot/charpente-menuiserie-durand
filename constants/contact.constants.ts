import type { Address, OpeningHours, SocialLinks } from "@/types/contact"

// Company contact details: single source of truth for the navbar, footer,
// contact section and service pages.

// Phone number in international format, used in tel: links.
export const PHONE_RAW = "+33676508551";
export const PHONE_DISPLAY = "+33 6 76 50 85 51";
export const EMAIL = "charpente.menuiserie.durand@gmail.com";

// Postal address of the workshop.
export const ADDRESS: Address = {
  street: "Z.A. la Pommeraie, Rue des Indes",
  city: "44780 Missillac",
  full: "Z.A. la Pommeraie, Rue des Indes, 44780 Missillac",
};

// Opening hours, one entry per day of the week.
export const HOURS: OpeningHours[] = [
  { day: "Lundi",    time: "08h00 - 18h30" },
  { day: "Mardi",    time: "08h00 - 18h30" },
  { day: "Mercredi", time: "08h00 - 18h30" },
  { day: "Jeudi",    time: "08h00 - 18h30" },
  { day: "Vendredi", time: "08h00 - 18h30" },
  { day: "Samedi",   time: "Fermé" },
  { day: "Dimanche", time: "Fermé" },
];

// Social network pages.
export const SOCIAL: SocialLinks = {
  facebook:  "https://www.facebook.com/profile.php?id=100063695462775",
  instagram: "https://www.instagram.com/charpentemenuiseriedurand/",
};

// Google Business reviews page, opened by the "Donnez votre avis" widget of the testimonials.
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?sca_esv=601739216&rlz=1C1ONGR_frFR1029FR1030&tbm=lcl&sxsrf=ACQVn0-fWAj5KZ3_YMpjnAs56s2pPg6k0w:1706281887129&q=Charpente+Menuiserie+Durand+Reviews&rflfq=1&num=20&stick=H4sIAAAAAAAAAONgkxI2NLSwsDC1NLIwszAzMTM0NDA12MDI-IpR2TkjsaggNa8kVcE3Na80szi1KDNVwaW0KDEvRSEotSwztbx4ESsxqgAd6xn9ZgAAAA&rldimm=1188859286864611050&hl=en-FR&sa=X&ved=2ahUKEwjahpOuq_uDAxVmbKQEHTqqAiEQ9fQKegQIRBAF&biw=1366&bih=607&dpr=1#lkt=LocalPoiReviews&lrd=0x480f89d613b78025:0x107fad38f97d46ea,3,,,,";
