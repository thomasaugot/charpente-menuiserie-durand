import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { services, slugs } from "@/constants/services.constants"
import { SERVICE_PROJECTS } from "@/constants/service-projects.constants"
import { serializeJsonLd } from "@/utils/seo-utils"
import {
  buildServiceBreadcrumbSchema,
  buildServiceMetadata,
  buildServiceSchema,
  getOtherServiceCards,
} from "@/utils/service-page"
import { ServiceClient } from "@/components/pages/services/ServiceClient"

// Next 16: `params` is a Promise
interface ServicePageProps {
  params: Promise<{ slug: string }>
}

// One static page per service, built at deploy time
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }))
}

// Title, description, keywords and share card of the page (utils/service-page.ts, 10-SEO)
export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = services[slug]
  return service ? buildServiceMetadata(service, slug) : {}
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = services[slug]

  // Unknown slug: Next renders app/not-found.tsx
  if (!service) {
    notFound()
  }

  const serviceCards = getOtherServiceCards(slug)
  const serviceSchema = buildServiceSchema(service, slug)
  const breadcrumbSchema = buildServiceBreadcrumbSchema(service, slug)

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
      <ServiceClient service={service} serviceCards={serviceCards} projects={SERVICE_PROJECTS[slug] ?? []} />
    </>
  )
}
