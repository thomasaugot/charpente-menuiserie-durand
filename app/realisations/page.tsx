import type { Metadata } from "next"
import { RealisationsClient } from "@/components/pages/realisations/RealisationsClient"
import { appConfig } from "@/config/app.config"
import { REALISATIONS_METADATA } from "@/constants/realisations.constants"
import { allRealisations } from "@/utils/realisations"
import { generatePageMetadata } from "@/utils/seo-utils"

// Title, description and canonical URL, built by the shared SEO helper (10-SEO)
export const metadata: Metadata = generatePageMetadata({
  title: REALISATIONS_METADATA.title,
  description: REALISATIONS_METADATA.description,
  canonical: `${appConfig.siteUrl}${REALISATIONS_METADATA.path}`,
})

// "Nos réalisations" (Server Component): every real job of the service pages, merged
export default function RealisationsPage() {
  return <RealisationsClient realisations={allRealisations()} />
}
