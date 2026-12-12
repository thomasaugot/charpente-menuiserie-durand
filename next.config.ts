import type { NextConfig } from "next"

// Next.js configuration.
// - reactCompiler: the React Compiler (babel-plugin-react-compiler) memoises components for us.
// - images: AVIF/WebP, one month cache, the device widths the design uses.
// - redirects: the old root-level service URLs (/carport) permanently redirect to
//   /services/<slug>. Search engines indexed these, so they must stay exactly as they are.
const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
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
