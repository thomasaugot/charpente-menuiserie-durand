"use client"

import { useEffect, useRef, useState, type TouchEvent } from "react"
import { SWIPE_THRESHOLD_PX } from "@/constants/layout.constants"

interface LightboxNavigationOptions {
  activeIndex: number
  // Number of photos in the series
  count: number
  onChange: (index: number) => void
}

// Moving between the photos of the lightbox: the arrow buttons (goTo), the keyboard arrows,
// a horizontal swipe, and the thumbnail strip kept centred on the current photo.
// `direction` says where the visitor is going (1 forward, -1 back, 0 just opened): the
// photo animation enters from that side.
export function useLightboxNavigation({ activeIndex, count, onChange }: LightboxNavigationOptions) {
  const [direction, setDirection] = useState(0)
  const stripRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const lastIndex = count - 1

  const goTo = (newIndex: number) => {
    if (newIndex < 0 || newIndex > lastIndex) return
    setDirection(newIndex > activeIndex ? 1 : -1)
    onChange(newIndex)
  }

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

  // A finger travelling more than SWIPE_THRESHOLD_PX sideways changes the photo
  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0].clientX
  }
  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return
    const distance = touchStartX.current - event.changedTouches[0].clientX
    if (distance > SWIPE_THRESHOLD_PX) goTo(activeIndex + 1)
    if (distance < -SWIPE_THRESHOLD_PX) goTo(activeIndex - 1)
    touchStartX.current = null
  }

  return {
    direction,
    goTo,
    stripRef,
    isFirst: activeIndex === 0,
    isLast: activeIndex === lastIndex,
    handleTouchStart,
    handleTouchEnd,
  }
}
