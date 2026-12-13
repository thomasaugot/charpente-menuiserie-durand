import type { AreaPage } from "@/types/area"

// Local pages (/charpentier/<slug>). VERIFIED FACTS ONLY, taken from what the site itself
// states (home "Qui sommes-nous ?", hero, contact details, reassurance approved by the owner):
// SARL created in 2020 in Missillac, Z.A. la Pommeraie; works around Pontchâteau, as far as
// Nantes and in the whole region; the services of the site; same contact from quote to fitting;
// frames prepared in the workshop, raised and fitted by the firm's own team; free quote;
// ten-year insurance. Nothing from the previous site, no distances, delays, prices or towns
// the site does not name.

// Copy shared by every local page
export const AREA_COPY = {
  kicker: "Zone d'intervention",
  servicesTitle: (name: string) => `Nos services à ${name}`,
  servicesLabel: "Services proposés",
  faqTitle: "Questions fréquentes",
  asideTitle: "L'entreprise",
  asideLead: "Charpente Menuiserie Durand, SARL de charpente et menuiserie créée en 2020 à Missillac.",
  otherAreasTitle: "Nos autres secteurs",
  breadcrumbHome: "Accueil",
}

export const AREA_PAGES: AreaPage[] = [
  {
    slug: "loire-atlantique",
    name: "Loire-Atlantique",
    heading: "Charpentier en Loire-Atlantique",
    metaTitle: "Charpentier en Loire-Atlantique (44), charpente et menuiserie",
    metaDescription: "Charpente Menuiserie Durand, charpentiers et menuisiers à Missillac (44), autour de Pontchâteau et jusqu'à Nantes. Charpente, ossature bois, carport, terrasse, bardage. Devis gratuit.",
    lead: "SARL de charpente et menuiserie créée en 2020 à Missillac, en Loire-Atlantique.",
    paragraphs: [
      "Charpente Menuiserie Durand est installée Z.A. la Pommeraie, à Missillac. Nous intervenons autour de Pontchâteau, jusqu'à Nantes et dans toute la région.",
      "Nous travaillons le bois sous toutes ses formes : charpentes traditionnelles et industrielles, extensions et maisons à ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries.",
      "Particulier ou professionnel, vous gardez le même interlocuteur du devis à la pose. La charpente est préparée à l'atelier, puis levée et posée sur place par notre propre équipe.",
      "Devis gratuit. Entreprise couverte par l'assurance décennale.",
    ],
    faq: [
      {
        q: "Où intervenez-vous ?",
        a: "Depuis Missillac, nous intervenons autour de Pontchâteau, jusqu'à Nantes et dans toute la région.",
      },
      {
        q: "Quels travaux réalisez-vous ?",
        a: "Nous travaillons le bois sous toutes ses formes : charpentes traditionnelles et industrielles, extensions et maisons à ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries.",
      },
      {
        q: "Le devis est-il gratuit ?",
        a: "Oui, le devis est gratuit et sans engagement.",
      },
      {
        q: "Êtes-vous couverts par l'assurance décennale ?",
        a: "Oui, l'entreprise est couverte par l'assurance décennale.",
      },
    ],
    placeType: "AdministrativeArea",
  },
  {
    slug: "pontchateau",
    name: "Pontchâteau",
    heading: "Charpentier près de Pontchâteau",
    metaTitle: "Charpentier près de Pontchâteau, entreprise de charpente",
    metaDescription: "Entreprise de charpente et menuiserie à Missillac, près de Pontchâteau : charpente, ossature bois, carport, terrasse, bardage, menuiseries. Devis gratuit.",
    lead: "Installés à Missillac, nous intervenons autour de Pontchâteau.",
    paragraphs: [
      "Charpente Menuiserie Durand est une SARL de charpente et menuiserie installée Z.A. la Pommeraie, à Missillac. Nous intervenons autour de Pontchâteau.",
      "Nous travaillons le bois sous toutes ses formes : charpentes traditionnelles et industrielles, extensions et maisons à ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries.",
      "Particulier ou professionnel, vous gardez le même interlocuteur du devis à la pose. La charpente est préparée à l'atelier, puis levée et posée sur place par notre propre équipe.",
      "Devis gratuit. Entreprise couverte par l'assurance décennale.",
    ],
    faq: [
      {
        q: "Intervenez-vous autour de Pontchâteau ?",
        a: "Oui. Nous sommes installés à Missillac et nous intervenons autour de Pontchâteau.",
      },
      {
        q: "Quels travaux réalisez-vous ?",
        a: "Nous travaillons le bois sous toutes ses formes : charpentes traditionnelles et industrielles, extensions et maisons à ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries.",
      },
      {
        q: "Le devis est-il gratuit ?",
        a: "Oui, le devis est gratuit et sans engagement.",
      },
      {
        q: "Êtes-vous couverts par l'assurance décennale ?",
        a: "Oui, l'entreprise est couverte par l'assurance décennale.",
      },
    ],
    placeType: "City",
  },
  {
    slug: "missillac",
    name: "Missillac",
    heading: "Charpentier à Missillac",
    metaTitle: "Charpentier à Missillac (44780)",
    metaDescription: "Charpente Menuiserie Durand, charpentiers et menuisiers à Missillac (44780), Z.A. la Pommeraie. Charpente, ossature bois, carport, terrasse, bardage, menuiseries. Devis gratuit.",
    lead: "Notre entreprise est installée 7\u00a0A impasse de la Brière, Z.A. La Pommeraie, à Missillac.",
    paragraphs: [
      "Charpente Menuiserie Durand est une SARL créée en 2020 à Missillac, en Loire-Atlantique.",
      "Nous travaillons le bois sous toutes ses formes : charpentes traditionnelles et industrielles, extensions et maisons à ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries.",
      "Particulier ou professionnel, vous gardez le même interlocuteur du devis à la pose. La charpente est préparée à l'atelier, puis levée et posée sur place par notre propre équipe.",
      "Devis gratuit. Entreprise couverte par l'assurance décennale.",
    ],
    faq: [
      {
        q: "Où se trouve votre entreprise ?",
        a: "7\u00a0A Impasse de la Brière, Z.A. La Pommeraie, 44780 Missillac. Nous sommes joignables du lundi au vendredi, de 8h00 à 18h30.",
      },
      {
        q: "Quels travaux réalisez-vous ?",
        a: "Nous travaillons le bois sous toutes ses formes : charpentes traditionnelles et industrielles, extensions et maisons à ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries.",
      },
      {
        q: "Le devis est-il gratuit ?",
        a: "Oui, le devis est gratuit et sans engagement.",
      },
      {
        q: "Êtes-vous couverts par l'assurance décennale ?",
        a: "Oui, l'entreprise est couverte par l'assurance décennale.",
      },
    ],
    placeType: "City",
  },
  {
    slug: "nantes",
    name: "Nantes",
    heading: "Charpentier jusqu'à Nantes",
    metaTitle: "Charpentier jusqu'à Nantes, charpente et ossature bois",
    metaDescription: "Charpente Menuiserie Durand, charpentiers et menuisiers à Missillac (44), intervient jusqu'à Nantes : charpente, ossature bois, extension, carport, terrasse. Devis gratuit.",
    lead: "Depuis Missillac, nous intervenons jusqu'à Nantes.",
    paragraphs: [
      "Charpente Menuiserie Durand est une SARL de charpente et menuiserie installée Z.A. la Pommeraie, à Missillac. Nous intervenons autour de Pontchâteau et jusqu'à Nantes.",
      "Nous travaillons le bois sous toutes ses formes : charpentes traditionnelles et industrielles, extensions et maisons à ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries.",
      "Particulier ou professionnel, vous gardez le même interlocuteur du devis à la pose. La charpente est préparée à l'atelier, puis levée et posée sur place par notre propre équipe.",
      "Devis gratuit. Entreprise couverte par l'assurance décennale.",
    ],
    faq: [
      {
        q: "Intervenez-vous à Nantes ?",
        a: "Oui. Depuis Missillac, nous intervenons autour de Pontchâteau et jusqu'à Nantes.",
      },
      {
        q: "Quels travaux réalisez-vous ?",
        a: "Nous travaillons le bois sous toutes ses formes : charpentes traditionnelles et industrielles, extensions et maisons à ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries.",
      },
      {
        q: "Le devis est-il gratuit ?",
        a: "Oui, le devis est gratuit et sans engagement.",
      },
      {
        q: "Êtes-vous couverts par l'assurance décennale ?",
        a: "Oui, l'entreprise est couverte par l'assurance décennale.",
      },
    ],
    placeType: "City",
  },
]
