// A share image of a page (Open Graph / Twitter card)
export interface ShareImage {
  url: string
  width: number
  height: number
  alt: string
}

// What a page gives generatePageMetadata (utils/seo-utils.ts)
export interface PageMetadataInput {
  title: string
  description: string
  canonical: string
  // Optional: the share cards can carry their own wording (service pages do)
  shareTitle?: string
  shareDescription?: string
  keywords?: string[]
  images?: ShareImage[]
}
