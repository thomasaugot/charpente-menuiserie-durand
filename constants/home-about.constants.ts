import type { HomeAboutPhoto } from "@/types/home"

// Copy of the "Qui sommes-nous ?" section (components/pages/home/HomeAbout.tsx).
// Only facts already stated elsewhere on the site: created in 2020, SARL, based Z.A. la
// Pommeraie in Missillac, works around Pontchâteau and Nantes, ten trades, décennale, free quote.
// No delays, figures or prices (see the note in contact.constants.ts).
export const HOME_ABOUT_COPY = {
  kicker: "Qui sommes-nous ?",
  title: "Une équipe de charpentiers à Missillac, depuis 2020",
  paragraphs: [
    "Charpente Menuiserie Durand est une SARL créée en 2020 à Missillac, en Loire-Atlantique. Nous sommes installés Z.A. la Pommeraie et nous intervenons partout en Loire-Atlantique et dans le Morbihan, à environ une heure de l'atelier.",
    "Nous travaillons le bois sous toutes ses formes : charpentes traditionnelles et industrielles, extensions et maisons à ossature bois, aménagement de combles, solivage, bardage, carports, préaux, terrasses et menuiseries.",
    "Particulier ou professionnel, vous gardez le même interlocuteur du devis à la pose. La charpente est préparée à l'atelier, puis levée et posée sur place par notre propre équipe.",
  ],
  // Not "Découvrir nos services": the hero button just above already says that
  servicesAction: { label: "Voir nos réalisations", href: "/#gallery" },
}

// The photos of the mosaic.
export const HOME_ABOUT_PHOTOS = {
  // Top right, wide: the team sitting on a roof frame. equipe-charpente.webp is
  // charpente-traditionnelle-25.webp upscaled 2x (Lanczos) with a light sharpen and contrast
  // lift only. Its tile is kept under ~60vw so the small source stays sharp.
  team: {
    src: "/assets/images/home/equipe-charpente.webp",
    alt: "Quatre charpentiers de l'équipe Durand assis sur une charpente traditionnelle en cours de pose",
  },
  // Bottom row, left: the crane lifting a truss
  lift: {
    src: "/assets/images/charpente-traditionnelle/charpente-traditionnelle-37.webp",
    alt: "Une ferme de charpente levée à la grue au-dessus d'une maison en parpaings",
  },
  // Not shown at the moment: a truss assembled on the workshop floor
  workshop: {
    src: "/assets/images/charpente-traditionnelle/charpente-traditionnelle-32.webp",
    alt: "Un charpentier assemble une ferme en bois au sol de l'atelier",
  },
  // Bottom row, right: a Durand carpenter guiding the truss
  carpenter: {
    src: "/assets/images/charpente-traditionnelle/charpente-traditionnelle-39.webp",
    alt: "Un charpentier de l'équipe Durand guide une ferme suspendue à la grue",
  },
} satisfies Record<string, HomeAboutPhoto>
