import type { Service } from "@/types/service"

// Every service the company offers, keyed by its URL slug (/services/<slug>).
// Used by the service pages, the sitemap and the "related services" section.
export const services: Record<string, Service> = {
  "charpente-traditionelle": {
    title: "Charpente traditionnelle",
    description:
      "Charpentes traditionnelles en bois massif, taillées à l'atelier puis levées et posées par notre équipe. Pour une maison neuve comme pour la rénovation d'une charpente ancienne.",
    images: [
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-01.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-02.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-03.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-04.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-05.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-06.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-07.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-08.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-09.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-10.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-11.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-12.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-13.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-14.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-15.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-16.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-17.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-18.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-19.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-20.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-21.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-22.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-23.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-24.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-25.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-26.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-27.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-28.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-29.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-30.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-31.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-32.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-33.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-34.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-35.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-36.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-37.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-38.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-39.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-40.webp",
      "/assets/images/charpente-traditionnelle/charpente-traditionnelle-41.webp",
    ],
  },
  "charpente-industrielle": {
    title: "Charpente industrielle",
    description:
      "Charpentes industrielles (fermettes) pour maisons, hangars, entrepôts et bâtiments professionnels. Nous les posons et les adaptons à votre projet, combles aménageables compris.",
    images: [
      "/assets/images/charpente-industrielle/charpente-industrielle-01.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-02.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-03.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-04.webp",
      "/assets/images/charpente-industrielle/charpente-industrielle-05.webp",
    ],
  },
  "extension-ou-maison-ossature": {
    title: "Extension et maison ossature bois",
    description:
      "Agrandissements et maisons à ossature bois, de la structure à la charpente et au bardage. Une construction sèche et rapide, adaptée à votre terrain et à vos plans.",
    images: [
      "/assets/images/extension-maison-ossature/extension-maison-ossature-01.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-02.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-03.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-04.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-05.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-06.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-07.webp",
      "/assets/images/extension-maison-ossature/extension-maison-ossature-08.webp",
    ],
  },
  "preau": {
    title: "Préau",
    description:
      "Préaux en bois sur mesure, ouverts ou adossés à la maison, pour abriter une terrasse, un coin repas ou du matériel.",
    images: [
      "/assets/images/preau/preau-01.webp",
      "/assets/images/preau/preau-02.webp",
      "/assets/images/preau/preau-03.webp",
    ],
  },
  "carport": {
    title: "Carport",
    description:
      "Carports en bois pour une ou plusieurs voitures, isolés ou adossés, avec ou sans bardage, dessinés pour s'accorder à votre maison.",
    images: [
      "/assets/images/carport/carport-01.webp",
      "/assets/images/carport/carport-02.webp",
      "/assets/images/carport/carport-03.webp",
      "/assets/images/carport/carport-04.webp",
      "/assets/images/carport/carport-05.webp",
      "/assets/images/carport/carport-06.webp",
      "/assets/images/carport/carport-07.webp",
      "/assets/images/carport/carport-08.webp",
      "/assets/images/carport/carport-09.webp",
      "/assets/images/carport/carport-10.webp",
    ],
  },
  "terrasse": {
    title: "Terrasse",
    description:
      "Terrasses en bois ou en composite, posées sur lambourdes, plots ou fondations selon le terrain.",
    images: [
      "/assets/images/terrasse/terrasse-01.webp",
      "/assets/images/terrasse/terrasse-02.webp",
      "/assets/images/terrasse/terrasse-03.webp",
      "/assets/images/terrasse/terrasse-04.webp",
      "/assets/images/terrasse/terrasse-05.webp",
      "/assets/images/terrasse/terrasse-06.webp",
    ],
  },
  "amenagement-des-combles": {
    title: "Aménagement des combles",
    description:
      "Transformation de combles en chambre, bureau ou espace de rangement : renfort de charpente, solivage, plancher et menuiseries.",
    images: [
      "/assets/images/amenagement-combles/amenagement-combles-01.webp",
      "/assets/images/amenagement-combles/amenagement-combles-02.webp",
      "/assets/images/amenagement-combles/amenagement-combles-03.webp",
      "/assets/images/amenagement-combles/amenagement-combles-04.webp",
    ],
  },
  "menuiserie-exterieure": {
    title: "Menuiserie extérieure",
    description:
      "Portes, fenêtres, volets, pergolas et abris de jardin : fabrication et pose de menuiseries extérieures en bois.",
    images: [
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-01.webp",
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-02.webp",
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-03.webp",
      "/assets/images/menuiserie-exterieure/menuiserie-exterieure-04.webp",
    ],
  },
  "bardage": {
    title: "Bardage",
    description:
      "Bardage bois, composite ou PVC pour habiller une maison ossature bois, une extension ou un mur en parpaing.",
    images: [
      "/assets/images/bardage/bardage-01.webp",
      "/assets/images/bardage/bardage-02.webp",
      "/assets/images/bardage/bardage-03.webp",
      "/assets/images/bardage/bardage-04.webp",
      "/assets/images/bardage/bardage-05.webp",
      "/assets/images/bardage/bardage-06.webp",
      "/assets/images/bardage/bardage-07.webp",
      "/assets/images/bardage/bardage-08.webp",
      "/assets/images/bardage/bardage-09.webp",
      "/assets/images/bardage/bardage-10.webp",
    ],
  },
  "solivage-porteur": {
    title: "Solivage porteur (plancher)",
    description:
      "Planchers porteurs en solives bois, en neuf ou en rénovation, dimensionnés selon la portée et les charges de votre bâtiment.",
    images: [
      "/assets/images/solivage-porteur/solivage-porteur-01.webp",
      "/assets/images/solivage-porteur/solivage-porteur-02.webp",
      "/assets/images/solivage-porteur/solivage-porteur-03.webp",
    ],
  },
  "menuiserie-generale": {
    title: "Menuiserie générale",
    description:
      "Meubles et agencements sur mesure, escaliers, parquets et habillages intérieurs, fabriqués et posés par notre équipe.",
    images: [
      "/assets/images/menuiserie-generale/menuiserie-generale-01.webp",
      "/assets/images/menuiserie-generale/menuiserie-generale-02.webp",
      "/assets/images/menuiserie-generale/menuiserie-generale-03.webp",
    ],
  },
};

// Slugs in declaration order: drives generateStaticParams, the sitemap and the related cards.
export const slugs: string[] = Object.keys(services);
