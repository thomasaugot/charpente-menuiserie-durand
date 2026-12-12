// Keywords added to every service page (where the company works, plus generic terms).
export const geoKeywords: string[] = [
  "missillac",
  "pontchateau",
  "pontchâteau",
  "loire-atlantique",
  "nantes",
  "saint-nazaire",
  "sud bretagne",
  "44",
  "devis gratuit",
  "artisan",
];

// Extra keywords specific to each service, keyed by slug.
export const serviceKeywordMap: Record<string, string[]> = {
  "charpente-traditionelle": [
    "charpente traditionnelle",
    "charpentier",
    "charpente bois",
    "charpente maison",
    "toiture bois",
    "charpente artisanale",
  ],
  "charpente-industrielle": [
    "charpente industrielle",
    "charpente entrepôt",
    "charpente bâtiment industriel",
    "structure bois industrielle",
  ],
  "extension-ou-maison-ossature": [
    "extension ossature bois",
    "maison ossature bois",
    "construction bois",
    "extension maison bois",
    "agrandissement maison",
  ],
  preau: [
    "préau bois",
    "abri bois",
    "préau sur mesure",
    "abri jardin bois",
    "construction préau",
  ],
  carport: [
    "carport bois",
    "abri voiture bois",
    "carport sur mesure",
    "garage bois",
    "abri voiture",
  ],
  terrasse: [
    "terrasse bois",
    "terrasse composite",
    "terrasse sur mesure",
    "construction terrasse",
    "pose terrasse bois",
  ],
  "amenagement-des-combles": [
    "aménagement combles",
    "combles perdus",
    "conversion combles",
    "aménagement sous toiture",
    "chambre combles",
  ],
  "menuiserie-exterieure": [
    "menuiserie extérieure",
    "pose fenêtres bois",
    "pose portes bois",
    "volets bois",
    "fenêtres sur mesure",
  ],
  bardage: [
    "bardage bois",
    "revêtement extérieur",
    "bardage façade",
    "bardage maison",
    "isolation extérieure",
  ],
  "solivage-porteur": [
    "solivage porteur",
    "plancher bois",
    "poutre bois",
    "renforcement plancher",
    "structure plancher",
  ],
  "menuiserie-generale": [
    "menuiserie générale",
    "menuisier",
    "fabrication sur mesure",
    "menuiserie intérieure",
    "menuiserie bois",
  ],
};
