// no-unit-test: one-line string escape, covered by the JSON-LD check in the SEO audit
import type { Metadata } from "next"
import type { PageMetadataInput } from "@/types/seo"
// Serialises a JSON-LD object for a <script type="application/ld+json"> tag.
// A bare JSON.stringify is not safe there: the HTML parser ends the script at the first
// "</script" whatever the JSON quoting, so every "<" is escaped as its unicode form.
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}

// Metadata of one page (10-SEO): title, description, canonical URL and the matching
// Open Graph / Twitter cards. The root layout's metadata fills in everything else
// (keywords and share images too, when a page gives none of its own). The share cards
// use the page title and description unless the page gives them their own wording.
export function generatePageMetadata({
  title,
  description,
  canonical,
  shareTitle = title,
  shareDescription = description,
  keywords,
  images,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    keywords,
    openGraph: { title: shareTitle, description: shareDescription, url: canonical, images },
    twitter: { title: shareTitle, description: shareDescription, images: images?.map((image) => image.url) },
    alternates: { canonical },
  }
}
