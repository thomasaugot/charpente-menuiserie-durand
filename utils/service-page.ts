// no-unit-test: plain object builders over constants, checked by the JSON-LD output in the SEO audit
// Data of a service page, worked out from constants/services.constants.ts
// (app/services/[slug]/page.tsx only calls these).
import { appConfig } from "@/config/app.config"
import { SERVICE_AREAS } from "@/constants/seo.constants"
import { geoKeywords, serviceKeywordMap } from "@/constants/service-keywords.constants"
import { SERVICE_METADATA_COPY, SERVICE_SHARE_IMAGE_SIZE } from "@/constants/service-page.constants"
import { services, slugs } from "@/constants/services.constants"
import { generatePageMetadata } from "@/utils/seo-utils"
import type { Metadata } from "next"
import type { Service, ServiceCard } from "@/types/service"

// The "other services" listed at the bottom of a page: every service except the current one
export function getOtherServiceCards(currentSlug: string): ServiceCard[] {
  return slugs
    .filter((slug) => slug !== currentSlug)
    .map((slug) => ({
      slug,
      title: services[slug].title,
      image: services[slug].images[0],
    }))
}

// schema.org Service of the page (search engines: what, by whom, where)
export function buildServiceSchema(service: Service, slug: string) {
  const base = appConfig.siteUrl
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@id": `${base}/#organization` },
    areaServed: SERVICE_AREAS.map((name) => ({ "@type": "Place", name })),
    url: `${base}/services/${slug}`,
    image: `${base}${service.images[0]}`,
  }
}

// schema.org breadcrumb: Accueil > Services > <service>
export function buildServiceBreadcrumbSchema(service: Service, slug: string) {
  const base = appConfig.siteUrl
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: base },
      { "@type": "ListItem", position: 2, name: "Services", item: `${base}/services` },
      { "@type": "ListItem", position: 3, name: service.title, item: `${base}/services/${slug}` },
    ],
  }
}

// Metadata of a service page: title and description built around the service name, its own
// keywords then the place names, and its first photo as the share image.
export function buildServiceMetadata(service: Service, slug: string): Metadata {
  const base = appConfig.siteUrl
  return generatePageMetadata({
    title: SERVICE_METADATA_COPY.title(service.title),
    description: SERVICE_METADATA_COPY.description(service.title),
    shareTitle: SERVICE_METADATA_COPY.shareTitle(service.title),
    shareDescription: SERVICE_METADATA_COPY.shareDescription(service.title),
    canonical: `${base}/services/${slug}`,
    keywords: [...(serviceKeywordMap[slug] ?? []), ...geoKeywords, ...SERVICE_METADATA_COPY.brandKeywords],
    images: [{ url: `${base}${service.images[0]}`, ...SERVICE_SHARE_IMAGE_SIZE, alt: service.title }],
  })
}
