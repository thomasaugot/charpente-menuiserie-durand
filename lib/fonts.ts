// Site fonts, loaded with next/font/local from public/assets/fonts.
//
// This file deliberately has NO "use client": app/layout.tsx (a Server Component) reads
// `.variable` from these objects, and a client module would hand it a reference instead.
// This is the one documented exception to "lib/ is always client-side".
//
// Each font exposes a CSS variable (--font-gotham, --font-dosis, --font-roboto-mono) that
// styles/theme.css maps to the font-sans / font-display / font-mono tokens.
import localFont from "next/font/local"

// Gotham Nights: the body font of the whole site.
export const gotamFont = localFont({
  src: "../public/assets/fonts/Gotham Nights.otf",
  variable: "--font-gotham",
  display: "swap",
})

// Dosis: headings, buttons, navigation, forms.
export const dosisFont = localFont({
  src: "../public/assets/fonts/Dosis-Regular.ttf",
  variable: "--font-dosis",
  display: "swap",
})

// Roboto Mono: technical accents.
export const robotoFont = localFont({
  src: "../public/assets/fonts/RobotoMono-Regular.ttf",
  variable: "--font-roboto-mono",
  display: "swap",
})
