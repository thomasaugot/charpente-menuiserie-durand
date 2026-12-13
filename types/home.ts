import type { ComponentType } from "react"

// An icon of components/ui/Icons.tsx, passed as a component so constants can name it
export type HomeIcon = ComponentType<{ className?: string }>

// One card of the "Nos engagements" section: icon, title, sentence
export interface HomeFeature {
  Icon: HomeIcon
  title: string
  description: string
}

// A photo of the "Qui sommes-nous ?" section
export interface HomeAboutPhoto {
  src: string
  alt: string
}

// One figure of the "Des chiffres qui parlent" band
export interface HomeStat {
  Icon: HomeIcon
  value: string
  label: string
}

// One photo card of the home "Découvrez nos services" grid
export interface HomeService {
  id: number
  title: string
  // Two-line summary shown on the photo
  description: string
  // Cover photo of the card
  image: string
  // Page of the service: /services/<slug>
  endPoint: string
}

// The photo open in the lightbox of the projects section
export interface ZoomedProjectPhoto {
  projectIndex: number
  imageIndex: number
}
