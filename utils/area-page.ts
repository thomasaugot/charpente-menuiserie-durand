// no-unit-test: vitest is not installed in this project (no test script by decision, 2026-12)
// Data of a local page (/charpentier/<slug>), worked out from constants/area-pages.constants.ts.
// app/charpentier/[zone]/page.tsx only calls these.
import { appConfig } from "@/config/app.config"
import { AREA_COPY, AREA_PAGES } from "@/constants/area-pages.constants"
import { generatePageMetadata } from "@/utils/seo-utils"
import type { Metadata } from "next"
import type { AreaPage } from "@/types/area"

// URL path of a local page
export function areaPath(slug: string): string {
  return `/charpentier/${slug}`
}

export function findArea(slug: string): AreaPage | undefined {
  return AREA_PAGES.find((area) => area.slug === slug)
}

// The other sectors, linked from the side column of each local page (internal links help
// search engines find and connect every local page)
export function otherAreas(slug: string): AreaPage[] {
  return AREA_PAGES.filter((area) => area.slug !== slug)
}

// Title, description, canonical and share card of a local page
export function buildAreaMetadata(area: AreaPage): Metadata {
  return generatePageMetadata({
    // The root layout's title template adds " | Charpente Menuiserie Durand"
    title: area.metaTitle,
    description: area.metaDescription,
    canonical: `${appConfig.siteUrl}${areaPath(area.slug)}`,
    keywords: [
      area.heading.toLowerCase(),
      `charpente ${area.name.toLowerCase()}`,
      `entreprise charpente ${area.name.toLowerCase()}`,
      `menuisier ${area.name.toLowerCase()}`,
      `ossature bois ${area.name.toLowerCase()}`,
      `carport ${area.name.toLowerCase()}`,
      `terrasse bois ${area.name.toLowerCase()}`,
    ],
  })
}

// JSON-LD of a local page, as one @graph: the web page about the firm in this place, its
// breadcrumb and its questions. The firm itself (#organization) is described once, in the
// root layout, and only referenced here.
export function buildAreaSchema(area: AreaPage) {
  const base = appConfig.siteUrl
  const url = `${base}${areaPath(area.slug)}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: area.heading,
        description: area.metaDescription,
        inLanguage: "fr-FR",
        isPartOf: { "@id": `${base}/#website` },
        about: { "@id": `${base}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        spatialCoverage: { "@type": area.placeType, name: area.name },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: AREA_COPY.breadcrumbHome, item: base },
          { "@type": "ListItem", position: 2, name: area.heading, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: area.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  }
}
