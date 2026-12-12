// Copy of the "Nos réalisations" page (app/realisations). Facts only: the jobs come from the
// project folders of the previous site, nothing is added about them.
export const REALISATIONS_COPY = {
  kicker: "Nos réalisations",
  title: "Nos chantiers en photos",
  lead: "Des chantiers réalisés par notre équipe. Choisissez un chantier pour voir toutes ses photos.",
  // Filter buttons
  filtersLabel: "Filtrer par service",
  all: "Tous",
  // "12 photos"
  photoCount: (count: number) => `${count} photo${count > 1 ? "s" : ""}`,
  // Accessible name of a job's cover: "Voir les photos : Terrasse en cumaru"
  openLabel: "Voir les photos",
  // "Terrasse en cumaru, photo 3"
  photo: "photo",
  // On the last thumbnail when the job has more photos: "+7"
  morePhotos: (count: number) => `+${count}`,
}

// Closing block of the page: the calm white panel with a brick strip (like the contact block
// and "Découvrez nos autres services"), not an advertising band
export const REALISATIONS_CTA = {
  title: "Parlons de votre projet",
  lead: "Parlez-nous de votre chantier : nous venons voir sur place et nous vous remettons un devis.",
}

// Search-engine and share-card copy of the page
export const REALISATIONS_METADATA = {
  title: "Nos réalisations | Charpente Menuiserie Durand, Missillac",
  description:
    "Les chantiers de Charpente Menuiserie Durand en photos : charpentes, ossature bois, terrasses, bardage, menuiseries. Artisans à Missillac (44).",
  path: "/realisations",
}

// Thumbnails under each job's cover photo
export const REALISATION_THUMB_COUNT = 4
