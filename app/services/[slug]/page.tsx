import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { appConfig } from "@/config/app.config"
import { services, slugs } from "@/constants/services.constants"
import { geoKeywords, serviceKeywordMap } from "@/constants/service-keywords.constants"
import { serializeJsonLd } from "@/utils/seo-utils"
import type { ServiceCard } from "@/types/service"
import { ServiceDetailsClient } from "@/components/pages/services/ServiceDetailsClient"

const BASE_URL = appConfig.siteUrl

// Next 16: `params` is a Promise
interface ServicePageProps {
  params: Promise<{ slug: string }>
}

// One static page per service, built at deploy time
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services[slug]

  if (!service) return {}

  const specificKeywords = serviceKeywordMap[slug] ?? []
  const ogImage = `${BASE_URL}${service.images[0]}`

  return {
    title: `${service.title} — Missillac, Pontchâteau, Loire-Atlantique`,
    description: `${service.title} par Charpente Menuiserie Durand, artisans à Missillac (44). Intervention sur Pontchâteau, Nantes et toute la Loire-Atlantique. Devis gratuit.`,
    keywords: [...specificKeywords, ...geoKeywords, "charpente", "menuiserie", "durand"],
    openGraph: {
      title: `${service.title} — Charpente Menuiserie Durand | Loire-Atlantique`,
      description: `${service.title} en Loire-Atlantique par Charpente Menuiserie Durand. Artisans basés à Missillac (44), interventions sur Pontchâteau, Nantes et toute la région. Devis gratuit.`,
      url: `${BASE_URL}/services/${slug}`,
      images: [{ url: ogImage, width: 1200, height: 800, alt: service.title }],
    },
    alternates: {
      canonical: `${BASE_URL}/services/${slug}`,
    },
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = services[slug]

  // Unknown slug: Next renders app/not-found.tsx
  if (!service) {
    notFound()
  }

  // "Other services" cards: every service except the one on screen
  const serviceCards: ServiceCard[] = slugs
    .filter((serviceSlug) => serviceSlug !== slug)
    .map((serviceSlug) => ({
      slug: serviceSlug,
      title: services[serviceSlug].title,
      image: services[serviceSlug].images[0],
    }))

  // ── Structured data ────────────────────────────────────────────────────────

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@id": `${BASE_URL}/#organization` },
    areaServed: [
      { "@type": "Place", name: "Missillac" },
      { "@type": "Place", name: "Pontchâteau" },
      { "@type": "Place", name: "Loire-Atlantique" },
      { "@type": "Place", name: "Nantes" },
      { "@type": "Place", name: "Saint-Nazaire" },
      { "@type": "Place", name: "Sud Bretagne" },
    ],
    url: `${BASE_URL}/services/${slug}`,
    image: `${BASE_URL}${service.images[0]}`,
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/#about` },
      { "@type": "ListItem", position: 3, name: service.title, item: `${BASE_URL}/services/${slug}` },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbSchema) }}
      />
      <ServiceDetailsClient service={service} serviceCards={serviceCards} />
    </>
  )
}
