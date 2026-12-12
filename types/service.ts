// One question/answer pair of a service's FAQ.
export interface ServiceFaq {
  q: string
  a: string
}

// A service offered by the company (charpente, carport, terrasse...).
// `images` are public paths such as "/assets/images/carport/img1.webp";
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
