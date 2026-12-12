import type { Metadata } from "next"
import { LegalClient } from "@/components/pages/legal/LegalClient"
import { appConfig } from "@/config/app.config"
import { LEGAL_META_DESCRIPTIONS, termsOfUse } from "@/constants/legal.constants"
import { generatePageMetadata } from "@/utils/seo-utils"

// Title, description and canonical URL of the page, built by the shared SEO helper (10-SEO)
export const metadata: Metadata = generatePageMetadata({
  title: termsOfUse.title,
  description: LEGAL_META_DESCRIPTIONS.terms,
  canonical: `${appConfig.siteUrl}/conditions-generales-utilisation`,
})

// Terms of use page (Server Component): the shared legal layout with its text
export default function TermsOfUsePage() {
  return <LegalClient content={termsOfUse} />
}
