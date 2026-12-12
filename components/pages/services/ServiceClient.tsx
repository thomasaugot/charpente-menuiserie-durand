"use client"

import dynamic from "next/dynamic"
import { useState } from "react"
import { ServiceHero } from "@/components/pages/services/ServiceHero"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { initScrollReveal, initScrollRevealColumns, initScrollRevealQuick } from "@/utils/animations/scroll-reveal"
import { initSlideInSides } from "@/utils/animations/slide-in-sides"
import { galleryPhotos, servicePhotoPool } from "@/utils/service-photos"
import type { Service, ServiceCard, ServiceProject } from "@/types/service"

// The hero is the first screen: imported statically. The sections below it and the photo
// viewer (opened on demand) load as separate chunks (14-PERFORMANCE).
const ServiceProjects = dynamic(() =>
  import("@/components/pages/services/ServiceProjects").then((m) => m.ServiceProjects),
)
const ServiceGallery = dynamic(() =>
  import("@/components/pages/services/ServiceGallery").then((m) => m.ServiceGallery),
)
const ServiceRelated = dynamic(() =>
  import("@/components/pages/services/ServiceRelated").then((m) => m.ServiceRelated),
)
const ImageLightbox = dynamic(() => import("@/components/ui/ImageLightbox").then((m) => m.ImageLightbox))

interface ServiceClientProps {
  service: Service
  // The other services, linked at the bottom of the page
  serviceCards: ServiceCard[]
  // Real jobs of this service (constants/service-projects.constants.ts), may be empty
  projects: ServiceProject[]
}

// Client side of a service page: hero, real jobs ("Nos chantiers"), the photo strip (same
// carousel as the home page, with its own lightbox), other services, and the lightbox of the
// hero photos.
export function ServiceClient({ service, serviceCards, projects }: ServiceClientProps) {
  const { title, description, images } = service
  // Every photo of the page (service + its jobs, each once): the hero mosaic, the strip and
  // the hero's viewer all draw from it
  const pool = servicePhotoPool(images, projects)
  // Index of the photo open in the lightbox, null while it is closed
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null)

  // The page's animations run HERE, never inside a section (each init finds its targets by
  // data-anim). critical: the hero entrance. timeout: jobs, other services, footer columns.
  useGSAPAnimations(
    () => ({
      critical: [initSlideInSides],
      timeout: [initScrollRevealQuick, initScrollReveal, initScrollRevealColumns],
    }),
  )

  return (
    <div className="bg-bg flex min-h-screen flex-col">
      <ServiceHero title={title} description={description} images={pool} openZoom={setZoomedIndex} />
      <ServiceProjects projects={projects} serviceImages={pool} />
      <ServiceGallery photos={galleryPhotos(pool)} title={title} />
      <ServiceRelated serviceCards={serviceCards} />

      <ImageLightbox
        images={pool}
        activeIndex={zoomedIndex}
        altPrefix={title}
        onChange={setZoomedIndex}
        onClose={() => setZoomedIndex(null)}
      />
    </div>
  )
}
