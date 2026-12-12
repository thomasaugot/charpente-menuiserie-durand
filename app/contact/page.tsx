import type { Metadata } from "next"
import { ContactClient } from "@/components/pages/contact/ContactClient"
import { appConfig } from "@/config/app.config"
import { CONTACT_METADATA } from "@/constants/contact.constants"
import { generatePageMetadata } from "@/utils/seo-utils"

// Title, description and canonical URL, built by the shared SEO helper (10-SEO)
export const metadata: Metadata = generatePageMetadata({
  title: CONTACT_METADATA.title,
  description: CONTACT_METADATA.description,
  canonical: `${appConfig.siteUrl}${CONTACT_METADATA.path}`,
})

// /contact (Server Component): the contact form and every way to reach the firm
export default function ContactPage() {
  return <ContactClient />
}
