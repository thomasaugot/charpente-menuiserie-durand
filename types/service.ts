// One question/answer pair of a service's FAQ.
export interface ServiceFaq {
  q: string
  a: string
}

// A service offered by the company (charpente, carport, terrasse...).
// `images` are public paths such as "/assets/images/carport/carport-01.webp";
// the first one is the cover (hero, Open Graph image, related card).
export interface Service {
  title: string
  description: string
  images: string[]
  faq: ServiceFaq[]
}

// Small card used by the "other services" section of a service page.
export interface ServiceCard {
  slug: string
  title: string
  image: string
}

// A real job shown on a service page ("Nos chantiers"): name, year, photos
export interface ServiceProject {
  title: string
  year: number
  images: string[]
}

// One service as listed on the /services page: what it is and its cover photo
export interface ServiceSummary {
  slug: string
  title: string
  description: string
  cover: string
}

// One tile of the service hero mosaic: which photo, its grid span, its image sizes
export interface ServiceHeroTile {
  index: number
  className: string
  sizes: string
  preload: boolean
}

// A hero mosaic layout: its grid classes and its tiles (constants/service-hero.constants.ts)
export interface ServiceHeroMosaic {
  grid: string
  tiles: ServiceHeroTile[]
}

