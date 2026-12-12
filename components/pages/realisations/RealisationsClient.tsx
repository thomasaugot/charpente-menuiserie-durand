"use client"

import dynamic from "next/dynamic"
import { useState } from "react"
import { RealisationsHeader } from "@/components/pages/realisations/RealisationsHeader"
import { RealisationsGrid } from "@/components/pages/realisations/RealisationsGrid"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { initScrollReveal, initScrollRevealColumns } from "@/utils/animations/scroll-reveal"
import { initStaggeredFadeUpDelayed } from "@/utils/animations/staggered-fade-up"
import { filterRealisations, realisationFilters } from "@/utils/realisations"
import type { Realisation } from "@/types/realisation"

// Below the first screen / opened on demand: separate chunks (14-PERFORMANCE)
const RealisationsCta = dynamic(() =>
  import("@/components/pages/realisations/RealisationsCta").then((m) => m.RealisationsCta),
)
const ImageLightbox = dynamic(() => import("@/components/ui/ImageLightbox").then((m) => m.ImageLightbox))

interface RealisationsClientProps {
  // Every real job, most recent first (utils/realisations.ts)
  realisations: Realisation[]
}

// Client side of "Nos réalisations": header with the service filters, the jobs grid, a calm
// closing call to action, and the photo viewer of the job opened (no contact form on this
// page: Thomas, Dec 2026).
export function RealisationsClient({ realisations }: RealisationsClientProps) {
  // Service picked in the filters, null = all jobs
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  // Job open in the viewer (its title) and the photo on screen
  const [openJob, setOpenJob] = useState<string | null>(null)
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)

  const shown = filterRealisations(realisations, activeFilter)
  const job = realisations.find((item) => item.title === openJob)

  // The page's animations run HERE (each init finds its targets by data-anim).
  // critical: the header lines lift in. timeout: the grid and the footer.
  useGSAPAnimations(() => ({
    critical: [initStaggeredFadeUpDelayed],
    timeout: [initScrollReveal, initScrollRevealColumns],
  }))

  return (
    <div className="bg-bg flex min-h-screen flex-col">
      <RealisationsHeader
        filters={realisationFilters(realisations)}
        activeFilter={activeFilter}
        onFilter={setActiveFilter}
        shownCount={shown.length}
      />
      <RealisationsGrid
        realisations={shown}
        onOpen={(jobIndex, imageIndex) => {
          setOpenJob(shown[jobIndex].title)
          setPhotoIndex(imageIndex)
        }}
      />
      <RealisationsCta />

      <ImageLightbox
        images={job?.images ?? []}
        activeIndex={job ? photoIndex : null}
        altPrefix={job?.title ?? ""}
        onChange={setPhotoIndex}
        onClose={() => setPhotoIndex(null)}
      />
    </div>
  )
}
