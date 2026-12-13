import type { Metadata } from "next"
import { appConfig } from "@/config/app.config"

// Root metadata of the site (title template, description, keywords, Open Graph, Twitter,
// robots, geo tags). Pages override only what differs (see app/services/[slug]/page.tsx).
export const rootMetadata: Metadata = {
  metadataBase: new URL(appConfig.siteUrl),
  title: {
    default: "Charpente Menuiserie Durand | Charpentier à Missillac, Pontchâteau, Loire-Atlantique",
    template: "%s | Charpente Menuiserie Durand",
  },
  description:
    "Entreprise de charpente et menuiserie à Missillac, près de Pontchâteau, depuis 2020. Charpentier en Loire-Atlantique : charpente, ossature bois, carport, terrasse, bardage. Devis gratuit.",
  keywords: [
    // Services principaux
    "charpente",
    "menuiserie",
    "charpente traditionnelle",
    "charpente industrielle",
    "ossature bois",
    "extension ossature bois",
    "maison ossature bois",
    "bardage",
    "terrasse bois",
    "carport",
    "préau",
    "solivage porteur",
    "aménagement combles",
    "menuiserie extérieure",
    "menuiserie générale",
    // Géographie : primaire
    "missillac",
    "pontchateau",
    "pontchâteau",
    "loire-atlantique",
    "44",
    // Géographie : secondaire
    "nantes",
    "saint-nazaire",
    "la baule",
    "pornichet",
    "donges",
    "prinquiau",
    "besné",
    "crossac",
    "sud bretagne",
    "sud-bretagne",
    "bretagne",
    "56",
    "ouest",
    // Combinaisons longue traîne
    "charpente pontchateau",
    "charpente missillac",
    "charpente nantes",
    "charpente loire-atlantique",
    "charpente sud bretagne",
    "menuiserie 44",
    "menuiserie nantes",
    "menuiserie pontchateau",
    "charpentier missillac",
    "charpentier pontchateau",
    "entreprise charpente pontchateau",
    "charpentier loire atlantique",
    "charpentier nantes",
    "charpentier saint-nazaire",
    "charpentier la baule",
    "charpentier savenay",
    "charpentier la roche-bernard",
    "charpentier vannes",
    "charpentier questembert",
    "charpentier nivillac",
    "charpentier presqu'île guérandaise",
    "charpentier morbihan",
    "sainte-anne-sur-brivet",
    "savenay",
    "campbon",
    "le pouliguen",
    "nivillac",
    "la roche-bernard",
    "arzal",
    "billiers",
    "questembert",
    "vannes",
    "charpentier 44",
    "artisan charpentier loire-atlantique",
    "artisan menuisier loire-atlantique",
    "toiture pontchateau",
    "extension maison bois Loire-Atlantique",
    "carport bois 44",
    "terrasse bois missillac",
    // Générique
    "construction bois",
    "travaux btp 44",
    "sur mesure",
    "devis gratuit",
    "devis",
    "entreprise",
    "durand",
    "pme",
  ],
  authors: [{ name: "Melvyn Durand" }],
  creator: "Charpente Menuiserie Durand",
  publisher: "Charpente Menuiserie Durand",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: appConfig.siteUrl,
    title: "Charpente Menuiserie Durand | Charpentier à Missillac, Pontchâteau, Loire-Atlantique",
    description:
      "Charpentiers et menuisiers à Missillac (44), autour de Pontchâteau et jusqu'à Nantes. Charpente, ossature bois, carport, terrasse, bardage. Devis gratuit.",
    images: [
      {
        url: "/assets/images/home/hero-charpente.webp",
        width: 1200,
        height: 630,
        alt: "Charpente Menuiserie Durand, artisans à Missillac, Loire-Atlantique",
      },
    ],
    siteName: "Charpente Menuiserie Durand",
  },
  twitter: {
    card: "summary_large_image",
    title: "Charpente Menuiserie Durand | Missillac (44)",
    description:
      "Artisans charpentiers et menuisiers en Loire-Atlantique. Devis gratuit.",
    images: ["/assets/images/home/hero-charpente.webp"],
  },
  alternates: {
    canonical: appConfig.siteUrl,
  },
  other: {
    "geo.region": "FR-44",
    "geo.placename": "Missillac, Loire-Atlantique",
    "geo.position": "47.466477;-2.154207",
    ICBM: "47.466477, -2.154207",
  },
};

// JSON-LD: the company as a LocalBusiness (address, hours, areas served, reviews).
// Serialised with serializeJsonLd() in app/layout.tsx.
// Towns the firm works in, as listed by the owner (Dec 2026): about one hour around
// Missillac, the Saint-Nazaire peninsula and close to Nantes. Used for schema.org areaServed
// (company and every service page).
export const WORK_TOWNS = ["Missillac", "Pontchâteau", "Sainte-Anne-sur-Brivet", "Besné", "Savenay", "Campbon", "Saint-Nazaire", "Pornichet", "La Baule", "Le Pouliguen", "Nivillac", "La Roche-Bernard", "Arzal", "Billiers", "Questembert", "Vannes"]
export const SERVICE_AREAS = [...WORK_TOWNS, "Nantes", "Loire-Atlantique", "Morbihan"]

export const localBusinessSchema = {
  "@context": "https://schema.org",
  // HomeAndConstructionBusiness: the most specific schema.org LocalBusiness type for a
  // carpentry firm (search engines read it as a local trade business)
  "@type": "HomeAndConstructionBusiness",
  "@id": `${appConfig.siteUrl}/#organization`,
  name: "Charpente Menuiserie Durand",
  legalName: "Sarl Charpente Menuiserie Durand",
  // What the firm does, in the words people search with (read by search engines and AI assistants)
  knowsAbout: [
    "Charpente traditionnelle",
    "Charpente industrielle",
    "Ossature bois",
    "Extension ossature bois",
    "Carport bois",
    "Préau",
    "Terrasse bois",
    "Bardage bois",
    "Solivage",
    "Aménagement de combles",
    "Menuiserie",
  ],
  url: appConfig.siteUrl,
  logo: {
    "@type": "ImageObject",
    url: `${appConfig.siteUrl}/assets/images/brand/logo-durand.png`,
    width: 230,
    height: 80,
  },
  image: `${appConfig.siteUrl}/assets/images/home/hero-charpente.webp`,
  description:
    "SARL de charpente et menuiserie créée en 2020 à Missillac (Loire-Atlantique) : charpente traditionnelle et industrielle, ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries. Interventions autour de Pontchâteau, jusqu'à Nantes.",
  foundingDate: "2020",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7 A Impasse de la Brière, Z.A. La Pommeraie",
    addressLocality: "Missillac",
    addressRegion: "Loire-Atlantique",
    postalCode: "44780",
    addressCountry: "FR",
  },
  // Taken from the firm's Google Maps pin (Dec 2026); keep in step with geo.position above
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.466477,
    longitude: -2.154207,
  },
  // The manager, as named by clients in their Google reviews (helps search engines and AI
  // assistants tie the firm to its people)
  founder: { "@type": "Person", name: "Melvyn Durand", jobTitle: "Gérant" },
  // The firm's own Google Maps listing (same link as the reviews on the site)
  hasMap: "https://www.google.com/maps?cid=1188859286864611050",
  telephone: "+33676508551",
  email: "charpente.menuiserie.durand@gmail.com",
  sameAs: [
    "https://www.facebook.com/profile.php?id=100063695462775",
    "https://www.instagram.com/charpentemenuiseriedurand/",
  ],
  // The owner's own list of towns (WORK_TOWNS), plus Nantes and the two departments
  areaServed: [
    ...WORK_TOWNS.map((name) => ({ "@type": "City", name })),
    { "@type": "City", name: "Nantes" },
    { "@type": "AdministrativeArea", name: "Loire-Atlantique" },
    { "@type": "AdministrativeArea", name: "Morbihan" },
  ],
  serviceType: [
    "Charpente traditionnelle",
    "Charpente industrielle",
    "Menuiserie générale",
    "Menuiserie extérieure",
    "Extension ossature bois",
    "Maison ossature bois",
    "Terrasse bois",
    "Bardage",
    "Aménagement combles",
    "Carport",
    "Préau",
    "Solivage porteur",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    reviewCount: "6",
    bestRating: "5",
    worstRating: "1",
  },
  review: [
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Marie Deshoux" },
      datePublished: "2025-03",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "Cette entreprise est intervenue pour refaire notre plancher à l'étage et faire un sarking. Le travail a été propre, soigné et rapide. Nous recommandons cette entreprise.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Antoine Martin" },
      datePublished: "2025-04",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "Très bon travail réalisé par l'équipe de l'entreprise Charpente et Menuiserie Durand. Mes travaux comprenaient la réalisation d'une trémie et la condamnation d'un escatrappe. Tout s'est parfaitement passé dans les délais et le coût imparti. Je recommande sans problème.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Lucie Billeret" },
      datePublished: "2023-06",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "Enfin un professionnel qui se soucie de ses clients ! M. Durand Melvyn a géré la pose de nos menuiseries et la charpente de notre construction de maison. Une charpente incroyable !",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Arno Lesaint" },
      datePublished: "2023-02",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "La SARL Charpente Menuiserie Durand est intervenue chez nous pour un renforcement de charpente. Le devis a été réalisé rapidement, le tarif compétitif. M. Durand et ses employés inspirent confiance. Résultat très propre et satisfaisant.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Davy Philippe" },
      datePublished: "2025-01",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "J'ai réalisé la charpente et l'ossature bois de mon extension avec Melvyn et son équipe. Entreprise sérieuse et très professionnelle.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Sylvie Nouvellon" },
      datePublished: "2021-03",
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "Je suis pleinement satisfaite de la société CMD. La prestation rendue (changement d'une poutre et création d'un jambage de renfort) est très qualitative. Entreprise sérieuse, travail soigné et très professionnel.",
    },
  ],
}

// JSON-LD: the website itself, published by the LocalBusiness above.
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${appConfig.siteUrl}/#website`,
  url: appConfig.siteUrl,
  name: "Charpente Menuiserie Durand",
  description:
    "Charpentiers et menuisiers à Missillac, en Loire-Atlantique : autour de Pontchâteau, jusqu'à Nantes",
  publisher: {
    "@id": `${appConfig.siteUrl}/#organization`,
  },
  inLanguage: "fr-FR",
};
