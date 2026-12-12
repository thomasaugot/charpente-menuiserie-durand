import type { Metadata } from "next"
import "@/globals.css"
import { localBusinessSchema, rootMetadata, websiteSchema } from "@/constants/seo.constants"
import { dosisFont, gotamFont, robotoFont } from "@/lib/fonts"
import { serializeJsonLd } from "@/utils/seo-utils"
import { SkipLink } from "@/components/ui/SkipLink"
import { Providers } from "@/components/layout/Providers"
import { MobileLogo } from "@/components/layout/MobileLogo"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

export const metadata: Metadata = rootMetadata

// Root layout (Server Component). Order in the page:
// skip link, JSON-LD data, then the providers which mount
// [logo + navbar] -> PageShell (<main>) -> footer as siblings.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Fonts are exposed as CSS variables (--font-gotham, --font-dosis, --font-roboto-mono)
  // that styles/theme.css maps to the font-sans / font-display / font-mono tokens.
  const fontVariables = `${gotamFont.variable} ${dosisFont.variable} ${robotoFont.variable}`

  return (
    <html lang="fr" className={fontVariables}>
      <body className="bg-bg font-sans">
        <SkipLink targetId="main-content" />
        {/* JSON-LD is data, not executable code: allowed in a Server Component */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSchema) }}
        />
        <Providers
          navbar={
            <>
              <MobileLogo />
              <Navbar />
            </>
          }
          footer={<Footer currentYear={new Date().getFullYear()} />}
        >
          {children}
        </Providers>
      </body>
    </html>
  )
}
