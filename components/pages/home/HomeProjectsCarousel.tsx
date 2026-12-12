"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/Button"
import { IconChevronLeft, IconChevronRight } from "@/components/ui/Icons"
import { GALLERY_IMAGES } from "@/constants/gallery.constants"
import { HOME_PROJECTS_COPY } from "@/constants/home-projects.constants"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"

// The photo viewer only opens on demand: its own chunk (14-PERFORMANCE)
const ImageLightbox = dynamic(() => import("@/components/ui/ImageLightbox").then((m) => m.ImageLightbox))

// Share of the visible strip one arrow click scrolls by
const SCROLL_STEP = 0.8

// Every photo of the gallery in one horizontal strip, edge to edge, square corners.
// - Swipe or trackpad on its own; two square arrow buttons (from md) scroll it by 80% of its
//   width. Native scroll with snap, so no carousel library and nothing to animate.
// - Any photo opens the whole gallery in the lightbox at that photo.
export function HomeProjectsCarousel() {
  // The scrolling strip, read by the arrows only (not an animation target)
  const stripRef = useRef<HTMLUListElement>(null)
  // Index of the photo open in the lightbox, null while it is closed
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null)

  const scrollBy = (direction: 1 | -1) => {
    const strip = stripRef.current
    if (!strip) return
    strip.scrollBy({ left: direction * strip.clientWidth * SCROLL_STEP, behavior: "smooth" })
  }

  return (
    <div className="mt-24">
      <div className="mb-8 px-6 lg:px-12">
      <div className="mx-auto flex max-w-7xl items-end justify-between gap-6">
        <h3 className="text-heading-sm font-display text-text">{HOME_PROJECTS_COPY.galleryTitle}</h3>
        <div className="hidden gap-2 md:flex">
          <Button
            variant="bare"
            size="none"
            onClick={() => scrollBy(-1)}
            aria-label={HOME_PROJECTS_COPY.previousLabel}
            className="bg-text text-paper hover:bg-primary size-12 transition-colors"
          >
            <IconChevronLeft className="size-5 shrink-0" />
          </Button>
          <Button
            variant="bare"
            size="none"
            onClick={() => scrollBy(1)}
            aria-label={HOME_PROJECTS_COPY.nextLabel}
            className="bg-text text-paper hover:bg-primary size-12 transition-colors"
          >
            <IconChevronRight className="size-5 shrink-0" />
          </Button>
        </div>
      </div>
      </div>

      <ul
        ref={stripRef}
        aria-label={HOME_PROJECTS_COPY.galleryTitle}
        className="scrollbar-hide flex snap-x snap-mandatory gap-1 overflow-x-auto"
      >
        {GALLERY_IMAGES.map((src, index) => (
          <li key={src} className="relative aspect-[4/3] w-[80vw] shrink-0 snap-start md:w-[24rem] lg:w-[28rem]">
            <Button
              variant="bare"
              size="none"
              onClick={() => setZoomedIndex(index)}
              aria-label={`${HOME_PROJECTS_COPY.galleryTitle}, ${HOME_PROJECTS_COPY.photo} ${index + 1}`}
              className="group absolute inset-0 overflow-hidden"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 64rem) 28rem, (min-width: 48rem) 24rem, 80vw"
                quality={70}
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_DATA_URL}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Button>
          </li>
        ))}
      </ul>

      <ImageLightbox
        images={GALLERY_IMAGES}
        activeIndex={zoomedIndex}
        altPrefix={HOME_PROJECTS_COPY.galleryTitle}
        onChange={setZoomedIndex}
        onClose={() => setZoomedIndex(null)}
      />
    </div>
  )
}
