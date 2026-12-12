import type { Metadata } from "next"
import { ServicesListClient } from "@/components/pages/services-list/ServicesListClient"
import { appConfig } from "@/config/app.config"
import { SERVICES_LIST_METADATA } from "@/constants/services-list.constants"
import { listServices } from "@/utils/services-list"
import { generatePageMetadata } from "@/utils/seo-utils"

// Title, description and canonical URL, built by the shared SEO helper (10-SEO)
export const metadata: Metadata = generatePageMetadata({
  title: SERVICES_LIST_METADATA.title,
  description: SERVICES_LIST_METADATA.description,
  canonical: `${appConfig.siteUrl}${SERVICES_LIST_METADATA.path}`,
})

// "Nos services" (Server Component): every service the company offers, listed on one page
export default function ServicesPage() {
  return <ServicesListClient services={listServices()} />
}
