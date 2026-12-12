import type { ServiceProject } from "@/types/service"

// Real jobs of each service, from the project folders of the previous site (cmdurand-2.0):
// each folder named the job, its material and its year (e.g. "Terrasse_Cumaru_2020"). Only
// those facts are used here, nothing invented. Photos were matched to this site's files by
// image fingerprint. Keyed by service slug, most recent job first. A service with no entry
// (préau, solivage porteur) simply shows no "Nos chantiers" section.
export const SERVICE_PROJECTS: Record<string, ServiceProject[]> = {
  "amenagement-des-combles": [
    { title: "Charpente industrielle avec zone aménageable", year: 2021, images: [
      "/assets/images/amenagement-combles/amenagement-combles-02.webp",
      "/assets/images/amenagement-combles/amenagement-combles-03.webp",
      "/assets/images/amenagement-combles/amenagement-combles-04.webp",
      "/assets/images/amenagement-combles/amenagement-combles-05.webp",
      "/assets/images/amenagement-combles/amenagement-combles-06.webp",
      "/assets/images/amenagement-combles/amenagement-combles-07.webp",
      "/assets/images/amenagement-combles/amenagement-combles-08.webp",
    ] },
  ],
  "bardage": [
    { title: "Bardage d'une maison ossature bois", year: 2024, images: [
      "/assets/images/bardage/bardage-08.webp",
      "/assets/images/bardage/bardage-09.webp",
      "/assets/images/bardage/bardage-12.webp",
      "/assets/images/bardage/bardage-13.webp",
      "/assets/images/bardage/bardage-14.webp",
      "/assets/images/bardage/bardage-15.webp",
      "/assets/images/bardage/bardage-16.webp",
      "/assets/images/bardage/bardage-17.webp",
    ] },
    { title: "Bardage sur mur en parpaing", year: 2021, images: [
      "/assets/images/bardage/bardage-18.webp",
      "/assets/images/bardage/bardage-19.webp",
    ] },
  ],
  "carport": [
    { title: "Charpente industrielle et carport traditionnel", year: 2021, images: [
      "/assets/images/carport/carport-03.webp",
    ] },
    { title: "Carport structure bois, bardage douglas", year: 2020, images: [
      "/assets/images/carport/carport-01.webp",
      "/assets/images/carport/carport-02.webp",
      "/assets/images/carport/carport-11.webp",
    ] },
  ],
  "charpente-industrielle": [
    { title: "Charpente industrielle", year: 2021, images: [
      "/assets/images/charpente-industrielle/charpente-industrielle-02.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-03.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-04.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-06.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-07.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-08.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-09.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-10.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-11.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-12.webp",
    ] },
    { title: "Charpente industrielle et carport traditionnel", year: 2021, images: [
      "/assets/images/charpente-industrielle/charpente-industrielle-05.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-13.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-14.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-15.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-16.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-17.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-18.webp",
    ] },
    { title: "Charpente industrielle d'une maison", year: 2021, images: [
      "/assets/images/charpente-industrielle/charpente-industrielle-01.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-19.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-20.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-21.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-22.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-23.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-24.webp",
    ] },
    { title: "Charpente industrielle avec zone aménageable", year: 2021, images: [
      "/assets/images/charpente-industrielle/charpente-industrielle-02.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-03.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-04.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-06.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-09.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-11.webp",
    ] },
  ],
  "charpente-traditionelle": [
    { title: "Charpente traditionnelle", year: 2024, images: [
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-08.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-09.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-49.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-50.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-51.webp",
    ] },
    { title: "Charpente traditionnelle et plancher porteur", year: 2024, images: [
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-03.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-04.webp",
    ] },
    { title: "Maison ossature bois et charpente", year: 2024, images: [
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-13.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-14.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-15.webp",
    ] },
  ],
  "extension-ou-maison-ossature": [
    { title: "Agrandissement en ossature bois", year: 2025, images: [
      "/assets/images/extension-maison-ossature/extension-maison-ossature-10.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-11.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-12.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-13.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-14.webp",
    ] },
    { title: "Bardage d'une maison ossature bois", year: 2024, images: [
      "/assets/images/extension-maison-ossature/extension-maison-ossature-06.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-07.webp",
    ] },
    { title: "Maison ossature bois et charpente", year: 2024, images: [
      "/assets/images/extension-maison-ossature/extension-maison-ossature-15.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-16.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-17.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-18.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-19.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-20.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-21.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-22.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-23.webp",
    ] },
  ],
  "menuiserie-exterieure": [
    { title: "Abri de jardin ossature bois et terrasse en cumaru", year: 2020, images: [
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-04.webp",
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-06.webp",
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-07.webp",
    ] },
    { title: "Fabrication d'une pergola", year: 2020, images: [
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-02.webp",
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-03.webp",
    ] },
  ],
  "menuiserie-generale": [
    { title: "Habillage d'un escalier béton en lamellé-collé chêne", year: 2020, images: [
      "/assets/images/menuiserie-generale/menuiserie-generale-01.webp",
      "/assets/images/menuiserie-generale/menuiserie-generale-02.webp",
      "/assets/images/menuiserie-generale/menuiserie-generale-04.webp",
    ] },
    { title: "Parquet en teck façon pont de bateau, salle de bain", year: 2020, images: [
      "/assets/images/menuiserie-generale/menuiserie-generale-03.webp",
    ] },
  ],
  "terrasse": [
    { title: "Abri de jardin ossature bois et terrasse en cumaru", year: 2020, images: [
      "/assets/images/terrasse/terrasse-04.webp",
      "/assets/images/terrasse/terrasse-05.webp",
      "/assets/images/terrasse/terrasse-06.webp",
    ] },
  ],}
