// Copy of the service pages (components/pages/services/)

export const SERVICE_PAGE_COPY = {
  // Small line above the h1
  kicker: "Nos services",
  galleryTitle: "Toutes les photos",
  // Arrow buttons of the photo strip
  previousLabel: "Photos précédentes",
  nextLabel: "Photos suivantes",
  // Real jobs of the service, with their year
  projectsTitle: "Nos chantiers",

  relatedTitle: "Découvrez nos autres services",
  // Line under the title, in the side strip of the block
  relatedLead: "Du gros œuvre bois aux finitions, la même équipe suit votre projet du devis à la pose.",
  // "Agrandir la photo 3 : Carport"
  zoomLabel: "Agrandir la photo",
}

// Search-engine and share-card copy of a service page, built around the service title
// (utils/service-page.ts buildServiceMetadata). Kept word for word from the original site.
export const SERVICE_METADATA_COPY = {
  title: (service: string) => `${service} à Missillac, Pontchâteau, Loire-Atlantique`,
  description: (service: string) =>
    `${service} par Charpente Menuiserie Durand, artisans à Missillac (44). Intervention sur Pontchâteau, Nantes et toute la Loire-Atlantique. Devis gratuit.`,
  shareTitle: (service: string) => `${service}, Charpente Menuiserie Durand | Loire-Atlantique`,
  shareDescription: (service: string) =>
    `${service} en Loire-Atlantique par Charpente Menuiserie Durand. Artisans basés à Missillac (44), interventions sur Pontchâteau, Nantes et toute la région. Devis gratuit.`,
  // Added to every service page after its own keywords and the place names
  brandKeywords: ["charpente", "menuiserie", "durand"],
}

// Size of the share image (the service's first photo), as announced to social networks
export const SERVICE_SHARE_IMAGE_SIZE = { width: 1200, height: 800 }
