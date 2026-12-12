import { IconAward, IconClock, IconHome, IconUsers } from "@/components/ui/Icons"
import type { HomeStat } from "@/types/home"

// Copy of the orange figures band (components/pages/home/HomeStats.tsx)
export const HOME_STATS_COPY = {
  title: "Des chiffres qui parlent",
  lead: "Notre engagement et notre savoir-faire au service de votre satisfaction",
}

export const HOME_STATS: HomeStat[] = [
  { Icon: IconAward, value: "100%", label: "Projets réussis" },
  { Icon: IconHome, value: "50+", label: "Clients satisfaits" },
  { Icon: IconUsers, value: "5★", label: "Note moyenne" },
  { Icon: IconClock, value: "48h", label: "Réponse garantie" },
]
