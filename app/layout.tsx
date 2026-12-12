import type { Metadata } from "next"
import localFont from "next/font/local"
import "@/globals.css"
import { localBusinessSchema, rootMetadata, websiteSchema } from "@/constants/seo.constants"
import { getCurrentYear } from "@/utils/date"
import { serializeJsonLd } from "@/utils/seo-utils"
import { SkipLink } from "@/components/ui/SkipLink"
import { Providers } from "@/components/layout/Providers"
import { PageLogo } from "@/components/layout/PageLogo"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

export const metadata: Metadata = rootMetadata

// Site fonts, loaded with next/font/local from public/assets/fonts (03-CSS_TOKENS: defined in
// the root layout). The original families of the site, kept on purpose (Thomas, Dec 2026:
// "I want my old font back" after a trial with another family):
// - Gotham Nights : the site font, set on <body>; every heading and title uses it
// - Dosis         : running text, buttons, navigation and forms (via the semantic text classes)
// - Roboto Mono   : small figures (review dates, the photo counter)
// Each exposes a CSS variable that styles/theme.css maps to font-sans / font-display / font-mono.
// Gotham Nights: the body font of the whole site, and its headings.
const gotamFont = localFont({
  src: [
    { path: "../public/assets/fonts/Gotham Nights.otf", weight: "400", style: "normal" },
    { path: "../public/assets/fonts/Gotham Nights Italic.otf", weight: "400", style: "italic" },
    { path: "../public/assets/fonts/Gotham Nights Bold.otf", weight: "700", style: "normal" },
    { path: "../public/assets/fonts/Gotham Nights Bold Italic.otf", weight: "700", style: "italic" },
  ],
  variable: "--font-gotham",
  display: "swap",
})

// Dosis: running text, buttons, navigation, forms.
const dosisFont = localFont({
  src: [
    { path: "../public/assets/fonts/Dosis-Light.ttf", weight: "300", style: "normal" },
    { path: "../public/assets/fonts/Dosis-Regular.ttf", weight: "400", style: "normal" },
    { path: "../public/assets/fonts/Dosis-Medium.ttf", weight: "500", style: "normal" },
    { path: "../public/assets/fonts/Dosis-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../public/assets/fonts/Dosis-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-dosis",
  display: "swap",
})

// Roboto Mono: small figures.
const robotoFont = localFont({
  src: "../public/assets/fonts/RobotoMono-Regular.ttf",
  variable: "--font-roboto-mono",
  display: "swap",
})

// Root layout (Server Component). Order in the page:
// skip link, JSON-LD data, then the providers which mount
// [logo + navbar] -> PageShell (<main>) -> footer as siblings, on every page.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Fonts are exposed as CSS variables (--font-gotham, --font-dosis, --font-roboto-mono)
  // that styles/theme.css maps to the font-sans / font-display / font-mono tokens.
  const fontVariables = `${gotamFont.variable} ${dosisFont.variable} ${robotoFont.variable}`

  return (
    <html lang="fr" className={fontVariables}>
      <body className="bg-bg font-display">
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
              <PageLogo />
              <Navbar />
            </>
          }
          footer={<Footer currentYear={getCurrentYear()} />}
        >
          {children}
        </Providers>
      </body>
    </html>
  )
}
