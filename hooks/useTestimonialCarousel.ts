"use client"

import { useEffect, useRef, useState } from "react"
import { TESTIMONIALS_AUTOPLAY_MS } from "@/constants/testimonials.constants"
import { useMotionPreference } from "@/hooks/useMotionPreference"

const SYSTEM_REDUCED_QUERY = "(prefers-reduced-motion: reduce)"

// The testimonials carousel: a horizontal scroll-snap track (3 cards on a computer, 2 on a
// tablet, 1 on a phone, set by the card widths in CSS). This hook:
// - goTo(index): scrolls the track so card `index` sits at its left edge
// - follows the scroll (swipe, trackpad, dots) to know which card is first on screen
// - slides to the next card every TESTIMONIALS_AUTOPLAY_MS, back to the first at the end,
//   paused while the pointer or the keyboard focus is inside (WCAG 2.2.2), and never when the
//   visitor asked for reduced motion (system setting or the site's toggle).
// The ref is for scrolling only, never handed to GSAP.
export function useTestimonialCarousel() {
  const trackRef = useRef<HTMLUListElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const { preference } = useMotionPreference()

  const goTo = (index: number) => {
    const track = trackRef.current
    const card = track?.children[index] as HTMLElement | undefined
    if (!track || !card) return
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" })
  }

  // The first card on screen = the one whose left edge is closest to the track's scroll
  const onScroll = () => {
    const track = trackRef.current
    if (!track) return
    const cards = Array.from(track.children) as HTMLElement[]
    let closest = 0
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - track.offsetLeft - track.scrollLeft)
      const best = Math.abs(cards[closest].offsetLeft - track.offsetLeft - track.scrollLeft)
      if (distance < best) closest = index
    })
    setActiveIndex(closest)
  }

  useEffect(() => {
    if (isPaused || preference === "reduced" || window.matchMedia(SYSTEM_REDUCED_QUERY).matches) return
    const timer = window.setInterval(() => {
      const track = trackRef.current
      if (!track) return
      // At the end of the track (last cards all visible): back to the first card
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
      if (atEnd) track.scrollTo({ left: 0, behavior: "smooth" })
      else goTo(activeIndex + 1)
    }, TESTIMONIALS_AUTOPLAY_MS)
    return () => window.clearInterval(timer)
    // goTo only reads the ref: re-running on activeIndex is enough
  }, [activeIndex, isPaused, preference])

  return {
    trackRef,
    activeIndex,
    goTo,
    onScroll,
    pause: () => setIsPaused(true),
    resume: () => setIsPaused(false),
  }
}
