import { IconAward, IconCheck, IconClock, IconLeaf, IconShield, IconUsers } from "@/components/ui/Icons"
import type { HomeFeature } from "@/types/home"

// Copy of the "Nos engagements" section (components/pages/home/HomeEngagements.tsx)
export const HOME_ENGAGEMENTS_COPY = {
  eyebrow: "Nos engagements",
  title: "Pourquoi faire confiance à CMD ?",
}

export const HOME_ENGAGEMENTS: HomeFeature[] = [
  { Icon: IconCheck, title: "Devis gratuit et détaillé", description: "Estimation précise et transparente de vos projets, sans engagement" },
  { Icon: IconShield, title: "Travaux garantis", description: "Garantie décennale et assurance responsabilité civile professionnelle" },
  { Icon: IconUsers, title: "Équipe qualifiée", description: "Artisans expérimentés et formés aux dernières techniques" },
  { Icon: IconLeaf, title: "Matériaux durables", description: "Sélection rigoureuse de bois certifiés et matériaux éco-responsables" },
  { Icon: IconClock, title: "Respect des délais", description: "Planning respecté et communication transparente tout au long du projet" },
  { Icon: IconAward, title: "Satisfaction client", description: "Plus de 200 projets réalisés avec un taux de satisfaction de 100%" },
]
