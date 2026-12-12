import type { HomeProject } from "@/types/home"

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

// The three featured jobs, photos from public/assets/images
export const HOME_PROJECTS: HomeProject[] = [
  {
    id: "agrandissement-ossature-bois-2025",
    title: "Agrandissement Ossature Bois",
    year: "2025",
    categories: ["Extension"],
    images: [
      "/assets/images/extension-maison-ossature/extension-maison-ossature-01.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-02.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-03.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-04.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-05.webp",
    ],
  },
  {
    id: "charpente-traditionnelle-2024",
    title: "Charpente Traditionnelle",
    year: "2024",
    categories: ["Charpente"],
    images: [
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-01.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-03.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-05.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-07.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-09.webp",
    ],
  },
  {
    id: "maison-ossature-bois-charpente-2024",
    title: "Maison Ossature Bois & Charpente",
    year: "2024",
    categories: ["Extension", "Charpente"],
    images: [
      "/assets/images/extension-maison-ossature/extension-maison-ossature-06.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-07.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-08.webp",
    ].concat([
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-13.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-21.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-29.webp",
    ],
    ),
  },
]
