import type { AreaPage } from "@/types/area"

// Local pages (/charpentier/<slug>). VERIFIED FACTS ONLY, taken from what the site itself
// states (home "Qui sommes-nous ?", hero, contact details, reassurance approved by the owner):
// SARL created in 2020 in Missillac, Z.A. la Pommeraie; the services of the site; same contact
// from quote to fitting; frames prepared in the workshop, raised and fitted by the firm's own
// team; free quote; ten-year insurance. The towns are the owner's own list (Dec 2026: about one
// hour around Missillac, the peninsula, close to Nantes). No distances, delays or prices.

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


// One local page per town of the owner's list (Dec 2026), built from the same verified facts
// as the pages above. `at` is the town with its French preposition ("à Savenay", "au Pouliguen").
interface TownPageInput {
  slug: string
  name: string
  at: string
  department: "Loire-Atlantique" | "Morbihan"
}

const TOWN_PAGES: TownPageInput[] = [
  { slug: "saint-nazaire", name: "Saint-Nazaire", at: "à Saint-Nazaire", department: "Loire-Atlantique" },
  { slug: "la-baule", name: "La Baule", at: "à La Baule", department: "Loire-Atlantique" },
  { slug: "pornichet", name: "Pornichet", at: "à Pornichet", department: "Loire-Atlantique" },
  { slug: "le-pouliguen", name: "Le Pouliguen", at: "au Pouliguen", department: "Loire-Atlantique" },
  { slug: "savenay", name: "Savenay", at: "à Savenay", department: "Loire-Atlantique" },
  { slug: "besne", name: "Besné", at: "à Besné", department: "Loire-Atlantique" },
  { slug: "campbon", name: "Campbon", at: "à Campbon", department: "Loire-Atlantique" },
  { slug: "sainte-anne-sur-brivet", name: "Sainte-Anne-sur-Brivet", at: "à Sainte-Anne-sur-Brivet", department: "Loire-Atlantique" },
  { slug: "nivillac", name: "Nivillac", at: "à Nivillac", department: "Morbihan" },
  { slug: "la-roche-bernard", name: "La Roche-Bernard", at: "à La Roche-Bernard", department: "Morbihan" },
  { slug: "arzal", name: "Arzal", at: "à Arzal", department: "Morbihan" },
  { slug: "billiers", name: "Billiers", at: "à Billiers", department: "Morbihan" },
  { slug: "questembert", name: "Questembert", at: "à Questembert", department: "Morbihan" },
  { slug: "vannes", name: "Vannes", at: "à Vannes", department: "Morbihan" },
]

function townPage({ slug, name, at, department }: TownPageInput): AreaPage {
  const code = department === "Morbihan" ? "56" : "44"
  return {
    slug,
    name,
    heading: `Charpentier ${at}`,
    metaTitle: `Charpentier ${at} (${code}), charpente et menuiserie`,
    metaDescription: `Charpente Menuiserie Durand, charpentiers et menuisiers basés à Missillac, interviennent ${at} : charpente, ossature bois, extension, carport, terrasse, bardage. Devis gratuit.`,
    // French: "en Loire-Atlantique" but "dans le Morbihan"
    lead: `Installés à Missillac, nous intervenons ${at}, ${department === "Morbihan" ? "dans le Morbihan" : "en Loire-Atlantique"}.`,
    paragraphs: [
      `Charpente Menuiserie Durand est une SARL de charpente et menuiserie installée Z.A. la Pommeraie, à Missillac. Nous intervenons ${at} comme partout en Loire-Atlantique et dans le Morbihan, à environ une heure de l'atelier.`,
      "Nous travaillons le bois sous toutes ses formes : charpentes traditionnelles et industrielles, extensions et maisons à ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries.",
      "Particulier ou professionnel, vous gardez le même interlocuteur du devis à la pose. La charpente est préparée à l'atelier, puis levée et posée sur place par notre propre équipe.",
      "Devis gratuit. Entreprise couverte par l'assurance décennale.",
    ],
    faq: [
      {
        q: `Intervenez-vous ${at} ?`,
        a: `Oui. Nous sommes installés à Missillac et nous intervenons ${at}, comme partout en Loire-Atlantique et dans le Morbihan.`,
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
    department,
  }
}

// The four first pages were written by hand; every other town comes from TOWN_PAGES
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
        a: "Partout en Loire-Atlantique et dans le Morbihan, à environ une heure de Missillac : de la presqu'île de Saint-Nazaire jusqu'à Vannes, et jusqu'à Nantes.",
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
    department: "Loire-Atlantique",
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
    department: "Loire-Atlantique",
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
    department: "Loire-Atlantique",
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
    department: "Loire-Atlantique",
  },
  ...TOWN_PAGES.map(townPage),
]

// The four local pages linked from the footer (every local page links to all the others in its
// "Nos autres secteurs" list)
export const FOOTER_AREA_PAGES = AREA_PAGES.slice(0, 4)

