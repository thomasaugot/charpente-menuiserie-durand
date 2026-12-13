"use client"

import Image from "next/image"
import { Button } from "@/components/ui/Button"
import { IconChevronLeft, IconChevronRight, IconClose } from "@/components/ui/Icons"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { LIGHTBOX_LABELS } from "@/constants/ui.constants"
import { useLightboxNavigation } from "@/hooks/useLightboxNavigation"
import { useLightboxSlide } from "@/hooks/useLightboxSlide"

interface LightboxViewerProps {
  // Id of the dialog, for the photo slide animation
  dialogId: string
  images: string[]
  activeIndex: number
  // What the photos show (the service name, or the gallery name): the viewer's title, and the
  // start of each photo's alt text
  altPrefix: string
  onChange: (index: number) => void
  onClose: () => void
}

// Inside of the photo viewer, in the site's own language: charcoal ground, square corners,
// the same solid square buttons as the photo strips (white here, orange on hover).
// - Top bar: what the photos show, and the position ("3 / 12", the number in orange).
// - The photo with its previous / next buttons (keyboard arrows and swipe work too).
// - The strip of square thumbnails, the current one outlined in orange.
// Elements marked lightbox-photo / lightbox-chrome are animated by lightbox-reveal.ts.
export function LightboxViewer({ dialogId, images, activeIndex, altPrefix, onChange, onClose }: LightboxViewerProps) {
  const { direction, goTo, stripRef, isFirst, isLast, handleTouchStart, handleTouchEnd } = useLightboxNavigation({
    activeIndex,
    count: images.length,
    onChange,
  })
  useLightboxSlide(dialogId, activeIndex, direction)

  // Square solid button shared by close / previous / next
  const squareButton =
    "bg-paper text-text hover:bg-primary hover:text-paper flex size-12 items-center justify-center transition-colors duration-200 disabled:pointer-events-none disabled:opacity-25"

  return (
    <>
      {/* Top bar: what the photos show + position, and close */}
      <div data-anim="lightbox-chrome" className="invisible flex shrink-0 items-center justify-between gap-6 px-5 pt-5 pb-3 lg:px-8">
        <div className="flex flex-wrap items-baseline gap-x-4">
          <p className="text-card-title text-paper">{altPrefix}</p>
          <p className="text-body text-paper tabular-nums">
            <span className="text-primary-light">{activeIndex + 1}</span>
            <span className="mx-1.5">/</span>
            {images.length}
          </p>
        </div>
        <Button variant="bare" size="none" onClick={onClose} aria-label={LIGHTBOX_LABELS.close} className={squareButton}>
          <IconClose className="size-5 shrink-0" />
        </Button>
      </div>

      {/* Photo area (swipe zone).
          Phones (below md): the photo runs edge to edge and the arrows sit in a strip under it
          (pb-18 keeps that strip free), because side padding for the arrows shrank landscape
          photos to a thin band. From md up: arrows on the photo's sides, as before.
          The arrows are centred with flex, never translate: GSAP rewrites transform on the
          lightbox-chrome elements, so a translate class could not be changed per breakpoint. */}
      <div className="relative flex-1 overflow-hidden" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <div data-anim="lightbox-photo" className="invisible absolute inset-0 px-0 py-2 max-md:pb-18 md:px-20 lg:px-28">
          <div className="relative h-full w-full">
            <Image
              src={images[activeIndex]}
              alt={`${altPrefix} ${activeIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain select-none"
              preload
              placeholder="blur"
              blurDataURL={IMAGE_BLUR_DATA_URL}
              draggable={false}
            />
          </div>
        </div>

        <div data-anim="lightbox-chrome" className="invisible absolute top-0 bottom-0 left-3 z-10 flex items-center max-md:top-auto max-md:bottom-3 lg:left-8">
          <Button
            variant="bare"
            size="none"
            onClick={() => goTo(activeIndex - 1)}
            disabled={isFirst}
            aria-label={LIGHTBOX_LABELS.previous}
            className={squareButton}
          >
            <IconChevronLeft className="size-5 shrink-0" />
          </Button>
        </div>
        <div data-anim="lightbox-chrome" className="invisible absolute top-0 bottom-0 right-3 z-10 flex items-center max-md:top-auto max-md:bottom-3 lg:right-8">
          <Button
            variant="bare"
            size="none"
            onClick={() => goTo(activeIndex + 1)}
            disabled={isLast}
            aria-label={LIGHTBOX_LABELS.next}
            className={squareButton}
          >
            <IconChevronRight className="size-5 shrink-0" />
          </Button>
        </div>
      </div>

      {/* Thumbnail strip (its p-2 leaves room for the orange outline, which the scroll area would clip) */}
      <div data-anim="lightbox-chrome" className="invisible shrink-0 px-4 pt-3 pb-5 lg:px-6">
        <div ref={stripRef} data-lenis-prevent className="scrollbar-hide flex gap-2 overflow-x-auto p-2">
          {images.map((src, index) => (
            <Button
              key={src}
              variant="bare"
              size="none"
              onClick={() => goTo(index)}
              aria-label={`${altPrefix} ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`relative h-12 w-16 shrink-0 overflow-hidden transition-opacity duration-200 lg:h-14 lg:w-20 ${
                index === activeIndex
                  ? "outline-primary opacity-100 outline-2 outline-offset-2"
                  : "opacity-40 hover:opacity-80"
              }`}
            >
              <Image src={src} alt="" fill sizes="5rem" className="object-cover" />
            </Button>
          ))}
        </div>
      </div>

      {/* Neighbours are fetched in advance so the next photo opens instantly */}
      {!isFirst && (
        <div aria-hidden="true" className="pointer-events-none invisible fixed top-0 left-0 size-px overflow-hidden">
          <Image src={images[activeIndex - 1]} alt="" fill sizes="100vw" preload />
        </div>
      )}
      {!isLast && (
        <div aria-hidden="true" className="pointer-events-none invisible fixed top-0 left-0 size-px overflow-hidden">
          <Image src={images[activeIndex + 1]} alt="" fill sizes="100vw" preload />
        </div>
      )}
    </>
  )
}
