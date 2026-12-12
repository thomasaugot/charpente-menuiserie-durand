import type { MetadataRoute } from "next"
import { appConfig } from "@/config/app.config"

// /robots.txt. The development block that used to be commented out is kept out on purpose:
// the site has always served the production rules everywhere.
export default function robots(): MetadataRoute.Robots {
  const baseUrl = appConfig.siteUrl

  return {
    rules: [
      // General rules for all search engines
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/", // Block API endpoints
          "/admin/", // Block admin areas
          "/private/", // Block private content
        ],
        crawlDelay: 1, // Be respectful to server
      },

      // Give Google special treatment (no crawl delay)
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/private/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
