"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { IconChevronDown, IconChevronUp } from "@/components/ui/Icons"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { useGalleryInitialCount } from "@/hooks/useGalleryInitialCount"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initScrollReveal } from "@/utils/animations/scroll-reveal"

interface ServiceGalleryProps {
  images: string[]
  title: string
  // Opens the lightbox on the photo at this index
  openZoom: (index: number) => void
}

// "Nos réalisations en photos": grid of the service photos. Shows a few (3 on phones, 6 on
// tablets, 8 on desktop) then "Voir plus" reveals them all.
export function ServiceGallery({ images, title, openZoom }: ServiceGalleryProps) {
  const { preference } = useMotionPreference()
  const initialCount = useGalleryInitialCount()
  const [isExpanded, setIsExpanded] = useState(false)

  const rootRef = useGSAPAnimations<HTMLElement>(
    () => ({
      critical: [(root) => initScrollReveal(root, preference === "reduced", { y: 10, duration: 0.3, stagger: 0.04 })],
    }),
    [preference, initialCount],
  )

  const canExpand = images.length > initialCount
  const visibleCount = isExpanded ? images.length : initialCount

  return (
    <section
      ref={rootRef}
      aria-labelledby="service-gallery-title"
      className="mx-auto w-full max-w-350 px-6 pb-24 md:px-12 lg:px-20"
    >
      <div className="border-text/10 mb-10 border-t pt-14">
        <h2
          id="service-gallery-title"
          aria-label="Nos réalisations en photos"
          className="text-section-title text-text"
        >
          <span aria-hidden="true" className="text-initial text-primary">N</span>
          <span aria-hidden="true">os réalisations en photos</span>
        </h2>
      </div>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {images.slice(0, visibleCount).map((src, index) => (
          // Only the photos shown from the start scroll-reveal; the ones added by "Voir plus"
          // are already on screen when they appear, so they show at once
          <li
            key={src}
            data-anim={index < initialCount ? "scroll-reveal" : undefined}
            className={index < initialCount ? "invisible" : undefined}
          >
            <Button
              variant="bare"
              size="none"
              onClick={() => openZoom(index)}
              aria-label={`Agrandir la photo ${index + 1} : ${title}`}
              className="group relative aspect-square w-full overflow-hidden rounded-xl shadow-md"
            >
              <Image
                src={src}
                alt={`${title} ${index + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_DATA_URL}
              />
            </Button>
          </li>
        ))}
      </ul>

      {canExpand && (
        <div className="flex justify-center pt-6">
          {isExpanded ? (
            <Button
              variant="text"
              size="none"
              onClick={() => setIsExpanded(false)}
              icon={<IconChevronUp size={24} />}
            >
              <span>Voir moins</span>
            </Button>
          ) : (
            <Button variant="text" size="none" onClick={() => setIsExpanded(true)}>
              <span>Voir plus</span>
              <IconChevronDown size={24} className="animate-bounce" />
            </Button>
          )}
        </div>
      )}
    </section>
  )
}
