"use client"

import Image from "next/image"
import { useEffect, useRef, useState, type TouchEvent } from "react"
import { Button } from "@/components/ui/Button"
import { IconChevronLeft, IconChevronRight, IconClose } from "@/components/ui/Icons"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initSlideInImage, initSlideOutImage } from "@/utils/animations/slide-in-image"

interface LightboxViewerProps {
  images: string[]
  activeIndex: number
  altPrefix: string
  onChange: (index: number) => void
  onClose: () => void
}

// Horizontal distance (px) a finger must travel to count as a swipe
const SWIPE_THRESHOLD = 50

// Inside of the lightbox: counter + close button, the photo with its previous/next arrows
// (keyboard arrows and swipe work too), and the strip of thumbnails.
export function LightboxViewer({ images, activeIndex, altPrefix, onChange, onClose }: LightboxViewerProps) {
  const { preference } = useMotionPreference()
  // 1 = moving forward, -1 = moving back, 0 = just opened: decides which side the photo comes from
  const [direction, setDirection] = useState(0)
  const stripRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)

  // Index of the photo really on screen. It follows activeIndex once the outgoing photo has
  // slid away; the counter and the thumbnails already show activeIndex.
  const [shownIndex, setShownIndex] = useState(activeIndex)

  const lastIndex = images.length - 1

  const goTo = (newIndex: number) => {
    if (newIndex < 0 || newIndex > lastIndex) return
    setDirection(newIndex > activeIndex ? 1 : -1)
    onChange(newIndex)
  }

  // A new photo is asked for: the current one slides out (0.2s), then the new one slides in
  // (0.3s). Asking again mid-way restarts the exit from where the photo is.
  const rootRef = useGSAPAnimations<HTMLDivElement>(
    () => ({
      critical: [
        (root) =>
          activeIndex !== shownIndex
            ? initSlideOutImage(root, direction, preference === "reduced", () => setShownIndex(activeIndex))
            : initSlideInImage(root, direction, preference === "reduced"),
      ],
    }),
    [activeIndex, shownIndex, direction, preference],
  )

  // Arrow keys move between photos (Escape is handled by the dialog itself)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" && activeIndex < lastIndex) {
        setDirection(1)
        onChange(activeIndex + 1)
      }
      if (event.key === "ArrowLeft" && activeIndex > 0) {
        setDirection(-1)
        onChange(activeIndex - 1)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [activeIndex, lastIndex, onChange])

  // Keep the active thumbnail in view inside the strip
  useEffect(() => {
    const thumbnail = stripRef.current?.children[activeIndex]
    thumbnail?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
  }, [activeIndex])

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    const distance = touchStartX.current - event.changedTouches[0].clientX
    if (distance > SWIPE_THRESHOLD) goTo(activeIndex + 1)
    if (distance < -SWIPE_THRESHOLD) goTo(activeIndex - 1)
    touchStartX.current = null
  }

  return (
    <>
      {/* Top bar: position in the series + close */}
      <div className="flex shrink-0 items-center justify-between px-5 pt-5 pb-2">
        <p className="text-body-sm text-paper/60 tabular-nums">
          {activeIndex + 1}
          <span className="text-paper/30 mx-1.5">/</span>
          {images.length}
        </p>
        <Button variant="glass" size="icon" onClick={onClose} aria-label="Fermer">
          <IconClose size={16} />
        </Button>
      </div>

      {/* Photo area (swipe zone) */}
      <div
        ref={rootRef}
        className="relative flex-1 overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <Button
          variant="glass"
          size="icon"
          onClick={() => goTo(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Précédent"
          className="absolute top-1/2 left-3 z-10 -translate-y-1/2 lg:left-6"
        >
          <IconChevronLeft size={18} />
        </Button>

        <div
          data-anim="slide-in-image"
          className="invisible absolute inset-0 flex items-center justify-center px-16 lg:px-24"
        >
          <div className="relative h-full w-full">
            <Image
              src={images[shownIndex]}
              alt={`${altPrefix} ${shownIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain select-none"
              priority
              placeholder="blur"
              blurDataURL={IMAGE_BLUR_DATA_URL}
              draggable={false}
            />
          </div>
        </div>

        <Button
          variant="glass"
          size="icon"
          onClick={() => goTo(activeIndex + 1)}
          disabled={activeIndex === lastIndex}
          aria-label="Suivant"
          className="absolute top-1/2 right-3 z-10 -translate-y-1/2 lg:right-6"
        >
          <IconChevronRight size={18} />
        </Button>
      </div>

      {/* Thumbnail strip */}
      <div className="shrink-0 px-4 pt-3 pb-5">
        <div ref={stripRef} className="scrollbar-hide flex gap-1.5 overflow-x-auto">
          {images.map((src, index) => (
            <Button
              key={src}
              variant="bare"
              size="none"
              onClick={() => goTo(index)}
              aria-label={`${altPrefix} ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`relative h-10 w-14 shrink-0 overflow-hidden rounded-lg transition-all duration-200 lg:h-11 lg:w-16 ${
                index === activeIndex ? "ring-primary opacity-100 ring-2" : "opacity-30 hover:opacity-60"
              }`}
            >
              <Image src={src} alt="" fill sizes="64px" className="object-cover" />
            </Button>
          ))}
        </div>
      </div>

      {/* Neighbours are fetched in advance so the next photo opens instantly */}
      {activeIndex > 0 && (
        <div aria-hidden="true" className="pointer-events-none invisible fixed top-0 left-0 size-px overflow-hidden">
          <Image src={images[activeIndex - 1]} alt="" fill sizes="100vw" priority />
        </div>
      )}
      {activeIndex < lastIndex && (
        <div aria-hidden="true" className="pointer-events-none invisible fixed top-0 left-0 size-px overflow-hidden">
          <Image src={images[activeIndex + 1]} alt="" fill sizes="100vw" priority />
        </div>
      )}
    </>
  )
}
