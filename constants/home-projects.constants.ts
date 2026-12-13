// Copy of the "Nos dernières réalisations" section (components/pages/home/HomeProjects.tsx)
export const HOME_PROJECTS_COPY = {
  // Button under the three jobs, to the page listing every job
  allAction: { label: "Voir toutes nos réalisations", href: "/realisations" },
  kicker: "Nos dernières réalisations",
  title: "Des projets qui témoignent de notre savoir-faire",
  lead: "Découvrez quelques-unes de nos réalisations récentes qui illustrent la diversité et la qualité de nos interventions.",
  openLabel: "Voir les photos",
  photo: "photo",
  photos: "photos",
  // The strip of every gallery photo under the three jobs (HomeProjectsCarousel)
  galleryTitle: "Nos chantiers en photos",
  previousLabel: "Photos précédentes",
  nextLabel: "Photos suivantes",
}

// Number of thumbnails under the large photo of each card
export const PROJECT_THUMB_COUNT = 3

// How many jobs the section shows: always the most recent ones from the réalisations
// (utils/realisations.ts), so a job added there reaches the home page by itself
export const HOME_PROJECT_COUNT = 3
