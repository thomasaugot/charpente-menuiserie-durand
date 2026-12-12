import type { MetadataRoute } from "next"
import { appConfig } from "@/config/app.config"
import { services, slugs } from "@/constants/services.constants"

const BASE_URL = appConfig.siteUrl
// Date of the last content update, shown to search engines
const LAST_BUILD = new Date("2025-06-01")

// /sitemap.xml: home, one entry per service (with its photos), then the two legal pages
export default function sitemap(): MetadataRoute.Sitemap {
  const serviceEntries: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: LAST_BUILD,
    changeFrequency: "monthly",
    priority: 0.8,
    images: services[slug].images.map((img) => `${BASE_URL}${img}`),
  }))

  return [
    {
      url: BASE_URL,
      lastModified: LAST_BUILD,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${BASE_URL}/assets/images/home.webp`, `${BASE_URL}/assets/images/logo.png`],
    },
    ...serviceEntries,
    {
      url: `${BASE_URL}/politique-de-confidentialite`,
      lastModified: LAST_BUILD,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/conditions-generales-utilisation`,
      lastModified: LAST_BUILD,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ]
}
