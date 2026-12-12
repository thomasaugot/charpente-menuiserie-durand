"use client"

import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { IconChevronDown, IconChevronUp } from "@/components/ui/Icons"
import { ImageLightbox } from "@/components/ui/ImageLightbox"
import { GALLERY_CHUNK_SIZE, GALLERY_IMAGES } from "@/constants/gallery.constants"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { getBentoClass, getBentoSizes } from "@/utils/bento-layout"

// "Nos réalisations en quelques photos": a bento grid of photos, 12 more at each "Voir plus".
// Clicking a photo opens it in the full-screen lightbox.
export function HomeGallery() {
  const [visibleCount, setVisibleCount] = useState(GALLERY_CHUNK_SIZE)
  // Index of the photo open in the lightbox, null while it is closed
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null)

  const allVisible = visibleCount >= GALLERY_IMAGES.length

  const showMore = () => setVisibleCount((previous) => Math.min(previous + GALLERY_CHUNK_SIZE, GALLERY_IMAGES.length))
  const showLess = () => setVisibleCount(GALLERY_CHUNK_SIZE)

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="brick-bg relative pb-20">
      <div className="px-6 pt-12 md:px-10 md:pt-16 lg:px-14">
        <h2
          id="gallery-title"
          aria-label="Nos réalisations en quelques photos"
          className="text-section-title text-text text-center lg:text-left"
        >
          <span aria-hidden="true" className="text-initial text-primary">N</span>
          <span aria-hidden="true">os réalisations en quelques photos</span>
        </h2>
      </div>

      {/* Bento grid */}
      <ul className="grid w-full auto-rows-[130px] grid-cols-2 gap-3 px-4 pt-6 pb-2 md:auto-rows-[160px] md:grid-cols-3 lg:auto-rows-[200px] lg:grid-cols-4 lg:px-10">
        {GALLERY_IMAGES.slice(0, visibleCount).map((src, index) => (
          <li key={src} className={`relative ${getBentoClass(index)}`}>
            <Button
              variant="bare"
              size="none"
              onClick={() => setZoomedIndex(index)}
              aria-label={`Agrandir la réalisation ${index + 1}`}
              className="group absolute inset-0 overflow-hidden rounded-2xl"
            >
              <Image
                src={src}
                alt={`réalisation ${index + 1}`}
                fill
                sizes={getBentoSizes(index)}
                quality={80}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_DATA_URL}
              />
            </Button>
          </li>
        ))}
      </ul>

      {/* Voir plus / Voir moins */}
      <div className="relative z-10 flex justify-center py-6">
        {allVisible ? (
          <Button variant="text" size="none" onClick={showLess} icon={<IconChevronUp size={24} />}>
            <span>Voir moins</span>
          </Button>
        ) : (
          <Button variant="text" size="none" onClick={showMore}>
            <span>Voir plus</span>
            <IconChevronDown size={24} className="animate-bounce" />
          </Button>
        )}
      </div>

      {/* Slanted dark band at the bottom */}
      <div
        aria-hidden="true"
        className="polygon bg-text absolute right-26.25 bottom-0 z-20 h-11 w-[120vw] -scale-y-100 overflow-hidden lg:-left-50 lg:h-14 lg:w-[49vw] xl:-left-60"
      />

      <ImageLightbox
        images={GALLERY_IMAGES}
        activeIndex={zoomedIndex}
        altPrefix="réalisation"
        onChange={setZoomedIndex}
        onClose={() => setZoomedIndex(null)}
      />
    </section>
  )
}
