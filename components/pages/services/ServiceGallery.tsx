"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/Button"
import { IconChevronLeft, IconChevronRight } from "@/components/ui/Icons"
import { SERVICE_PAGE_COPY } from "@/constants/service-page.constants"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"

// The photo viewer only opens on demand: its own chunk (14-PERFORMANCE)
const ImageLightbox = dynamic(() => import("@/components/ui/ImageLightbox").then((m) => m.ImageLightbox))

interface ServiceGalleryProps {
  // Photos of the strip: the service's and its jobs', minus the hero ones (utils/service-photos.ts)
  photos: string[]
  title: string
}

// Share of the visible strip one arrow click scrolls by
const SCROLL_STEP = 0.8

// "Toutes les photos": the same carousel as the home page. The service's and its jobs' photos
// the hero does not show, in one horizontal strip, edge to edge, square corners. Swipe or trackpad on its
// own; two square arrow buttons (from md) scroll it by 80% of its width. Native scroll with
// snap, nothing to animate. Any photo opens the page lightbox at that photo.
export function ServiceGallery({ photos, title }: ServiceGalleryProps) {
  // The scrolling strip, read by the arrows only (not an animation target)
  const stripRef = useRef<HTMLUListElement>(null)
  // Index of the photo open in the lightbox, null while it is closed
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null)

  const scrollBy = (direction: 1 | -1) => {
    const strip = stripRef.current
    if (!strip) return
    strip.scrollBy({ left: direction * strip.clientWidth * SCROLL_STEP, behavior: "smooth" })
  }

  // A service with no photo outside the hero and no job photos: no strip
  if (photos.length === 0) return null

  return (
    <section aria-labelledby="service-gallery-title" className="w-full pb-20">
      <div className="mb-8 px-6 lg:px-12">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-6">
          <h2 id="service-gallery-title" className="text-title text-text font-sans [word-spacing:-0.12em]">
            {SERVICE_PAGE_COPY.galleryTitle}
          </h2>
          <div className="hidden gap-2 md:flex">
            <Button
              variant="bare"
              size="none"
              onClick={() => scrollBy(-1)}
              aria-label={SERVICE_PAGE_COPY.previousLabel}
              className="bg-text text-paper hover:bg-primary size-12 transition-colors"
            >
              <IconChevronLeft className="size-5 shrink-0" />
            </Button>
            <Button
              variant="bare"
              size="none"
              onClick={() => scrollBy(1)}
              aria-label={SERVICE_PAGE_COPY.nextLabel}
              className="bg-text text-paper hover:bg-primary size-12 transition-colors"
            >
              <IconChevronRight className="size-5 shrink-0" />
            </Button>
          </div>
        </div>
      </div>

      <ul
        ref={stripRef}
        aria-label={SERVICE_PAGE_COPY.galleryTitle}
        className="scrollbar-hide flex snap-x snap-mandatory gap-1 overflow-x-auto"
      >
        {photos.map((src, index) => (
          <li key={src} className="relative aspect-[4/3] w-[80vw] shrink-0 snap-start md:w-[24rem] lg:w-[28rem]">
            <Button
              variant="bare"
              size="none"
              onClick={() => setZoomedIndex(index)}
              aria-label={`${SERVICE_PAGE_COPY.zoomLabel} ${index + 1} : ${title}`}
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
        images={photos}
        activeIndex={zoomedIndex}
        altPrefix={title}
        onChange={setZoomedIndex}
        onClose={() => setZoomedIndex(null)}
      />
    </section>
  )
}
