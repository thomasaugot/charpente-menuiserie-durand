// A sector the company works in, with its own local page at /charpentier/<slug>
// (constants/area-pages.constants.ts). These pages answer local searches such as
// "charpentier Loire-Atlantique" or "entreprise charpente Pontchâteau".
export interface AreaFaq {
  q: string
  a: string
}

export interface AreaPage {
  slug: string
  // Place name as written in French: "Pontchâteau", "Loire-Atlantique"
  name: string
  // The one h1 of the page: "Charpentier à Pontchâteau"
  heading: string
  // Search-engine title and description of the page
  metaTitle: string
  metaDescription: string
  // Lead under the h1, then the paragraphs of the page (verified facts only, see the note at
  // the top of constants/area-pages.constants.ts)
  lead: string
  paragraphs: string[]
  // Short questions and answers, shown on the page and sent as FAQPage JSON-LD
  faq: AreaFaq[]
  // schema.org type of the place: a town (City) or the department (AdministrativeArea)
  placeType: "City" | "AdministrativeArea"
  // Department the place is in
  department: "Loire-Atlantique" | "Morbihan"
}
