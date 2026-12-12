"use client"

import { useState } from "react"
import { ServiceGallery } from "@/components/pages/services/ServiceGallery"
import { ServiceHero } from "@/components/pages/services/ServiceHero"
import { ServiceRelated } from "@/components/pages/services/ServiceRelated"
import { ImageLightbox } from "@/components/ui/ImageLightbox"
import type { Service, ServiceCard } from "@/types/service"

interface ServiceDetailsClientProps {
  service: Service
  // The other services, linked at the bottom of the page
  serviceCards: ServiceCard[]
}

// Client side of a service page: hero, photo gallery, other services, and the lightbox
// shared by the hero and the gallery (they only tell it which photo to open).
export function ServiceDetailsClient({ service, serviceCards }: ServiceDetailsClientProps) {
  const { title, description, images } = service
  // Index of the photo open in the lightbox, null while it is closed
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null)

  return (
    <div className="brick-bg flex min-h-screen flex-col">
      <ServiceHero title={title} description={description} images={images} openZoom={setZoomedIndex} />
      {images.length > 1 && <ServiceGallery images={images} title={title} openZoom={setZoomedIndex} />}
      <ServiceRelated serviceCards={serviceCards} />

      <ImageLightbox
        images={images}
        activeIndex={zoomedIndex}
        altPrefix={title}
        onChange={setZoomedIndex}
        onClose={() => setZoomedIndex(null)}
      />
    </div>
  )
}
