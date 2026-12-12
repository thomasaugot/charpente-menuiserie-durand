import type { NextConfig } from "next"

// Next.js configuration.
// - reactCompiler: the React Compiler (babel-plugin-react-compiler) memoises components for us.
// - experimental.staleTimes: the router keeps visited pages in memory for 120s.
// - images: AVIF/WebP, one month cache, the device widths the design uses.
// - redirects: the old root-level service URLs (/carport) permanently redirect to
//   /services/<slug>. Search engines indexed these, so they must stay exactly as they are.
// - headers: the security headers of 11-SECURITY on every response, and no "X-Powered-By".

// Security headers (11-SECURITY). The CSP only holds the directives that cannot break GSAP,
// Next or EmailJS inline code. camera/microphone/geolocation are off: the site uses none.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'" },
]

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Keep visited pages in the router's memory for 2 minutes, so going back to a page is instant
  // (14-PERFORMANCE, Fast navigation 5).
  experimental: { staleTimes: { dynamic: 120, static: 120 } },
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }]
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
    // Every `quality` used by an <Image> must be listed (Next 16 refuses the others)
    qualities: [75, 80, 85],
  },
  async redirects() {
    const serviceRedirects = [
      "charpente-traditionelle",
      "charpente-industrielle",
      "extension-ou-maison-ossature",
      "preau",
      "carport",
      "terrasse",
      "amenagement-des-combles",
      "menuiserie-exterieure",
      "bardage",
      "solivage-porteur",
      "menuiserie-generale",
    ].map((slug) => ({
      source: `/${slug}`,
      destination: `/services/${slug}`,
      permanent: true,
    }))

    return serviceRedirects
  },
}

export default nextConfig
