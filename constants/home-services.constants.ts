import type { HomeService } from "@/types/home"

// Copy of the home services section (components/pages/home/HomeServices.tsx)
export const HOME_SERVICES_COPY = {
  kicker: "Nos métiers",
  title: "Découvrez nos services",
  lead: "De la charpente traditionnelle aux finitions sur mesure, nous maîtrisons tous les métiers du bois",
  text: "Artisans passionnés depuis 2020, nous transformons vos idées en réalisations durables et esthétiques",
  cardAction: "Découvrir",
  ctaTitle: "Un projet sur mesure ? Parlons-en ensemble",
  ctaText:
    "Chaque projet est unique. Découvrez l'ensemble de nos services ou contactez-nous directement pour discuter de vos besoins spécifiques.",
}

// The nine service cards of the home page, in the order of the old site
export const HOME_SERVICES: HomeService[] = [
  { id: 1, title: "Charpente traditionnelle", endPoint: "/services/charpente-traditionelle", image: "/assets/images/charpente-traditionnelle/charpente-traditionnelle-02.webp", description: "Spécialiste en charpente traditionnelle en bois massif. Assemblages tenons-mortaises selon les règles de l'art pour des structures durables et authentiques." },
  { id: 2, title: "Charpente industrielle", endPoint: "/services/charpente-industrielle", image: "/assets/images/charpente-industrielle/charpente-industrielle-02.webp", description: "Charpentes industrielles pour hangars, entrepôts et bâtiments commerciaux. Grandes portées et solutions techniques adaptées à vos contraintes." },
  { id: 3, title: "Extension et ossature bois", endPoint: "/services/extension-ou-maison-ossature", image: "/assets/images/extension-maison-ossature/extension-maison-ossature-01.webp", description: "Extensions et constructions ossature bois. Agrandissez votre espace avec une solution écologique, performante et rapide à mettre en œuvre." },
  { id: 4, title: "Menuiserie générale", endPoint: "/services/menuiserie-generale", image: "/assets/images/menuiserie-generale/menuiserie-generale-01.webp", description: "Fabrication sur mesure de meubles, placards et agencements intérieurs. Menuiserie artisanale parfaitement adaptée à vos espaces." },
  { id: 5, title: "Menuiserie extérieure", endPoint: "/services/menuiserie-exterieure", image: "/assets/images/menuiserie-exterieure/menuiserie-exterieure-02.webp", description: "Portes, fenêtres, volets et menuiseries extérieures sur mesure. Performance thermique et esthétique pour valoriser votre façade." },
  { id: 6, title: "Terrasses bois", endPoint: "/services/terrasse", image: "/assets/images/terrasse/terrasse-01.webp", description: "Terrasses en bois et composite pour créer votre espace détente. Matériaux durables et finitions esthétiques pour profiter de l'extérieur." },
  { id: 7, title: "Bardage et revêtement", endPoint: "/services/bardage", image: "/assets/images/bardage/bardage-12.webp", description: "Bardages bois, composite et PVC pour protéger et embellir votre façade. Large choix de matériaux et de finitions." },
  { id: 8, title: "Aménagement de combles", endPoint: "/services/amenagement-des-combles", image: "/assets/images/amenagement-combles/amenagement-combles-01.webp", description: "Transformation de vos combles en espace habitable. Gagnez de la surface avec un aménagement fonctionnel et confortable." },
  { id: 9, title: "Carports", endPoint: "/services/carport", image: "/assets/images/carport/carport-01.webp", description: "Carports en bois pour protéger vos véhicules. Abris élégants et fonctionnels parfaitement intégrés à votre propriété." },
]
