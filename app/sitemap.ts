import type { MetadataRoute } from "next"
import { appConfig } from "@/config/app.config"
import { AREA_PAGES } from "@/constants/area-pages.constants"
import { services, slugs } from "@/constants/services.constants"

const BASE_URL = appConfig.siteUrl
// Date of the last content update, shown to search engines
const LAST_BUILD = new Date("2026-12-13")

// /sitemap.xml: home, contact, services, réalisations, one entry per service (with its photos),
// the local pages, then the two legal pages
export default function sitemap(): MetadataRoute.Sitemap {
  const serviceEntries: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: LAST_BUILD,
    changeFrequency: "monthly",
    priority: 0.8,
    images: services[slug].images.map((img) => `${BASE_URL}${img}`),
  }))

  // Local pages (/charpentier/<slug>): high priority, they answer "charpentier <place>"
  const areaEntries: MetadataRoute.Sitemap = [
    ...AREA_PAGES.map((area) => ({
      url: `${BASE_URL}/charpentier/${area.slug}`,
      lastModified: LAST_BUILD,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ]

  return [
    {
      url: BASE_URL,
      lastModified: LAST_BUILD,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${BASE_URL}/assets/images/home/hero-charpente.webp`, `${BASE_URL}/assets/images/brand/logo-durand.png`],
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: LAST_BUILD,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/services`,
      lastModified: LAST_BUILD,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/realisations`,
      lastModified: LAST_BUILD,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...serviceEntries,
    ...areaEntries,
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
