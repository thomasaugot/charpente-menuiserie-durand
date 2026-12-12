import type { MetadataRoute } from "next"
import { appConfig } from "@/config/app.config"

// AI assistants and AI search engines, allowed by name so they can read and quote the site
// when someone asks them for a carpenter in Loire-Atlantique (ChatGPT, Perplexity, Claude,
// Gemini, Copilot, Apple Intelligence...). A crawler absent from this list follows the "*" rule.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "MistralAI-User",
]

const DISALLOWED = ["/api/", "/admin/", "/private/"]

// /robots.txt. The site has always served the production rules everywhere. No crawl delay:
// it only slows down how fast new pages get indexed.
export default function robots(): MetadataRoute.Robots {
  const baseUrl = appConfig.siteUrl

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOWED },
      { userAgent: "Googlebot", allow: "/", disallow: DISALLOWED },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: DISALLOWED },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
