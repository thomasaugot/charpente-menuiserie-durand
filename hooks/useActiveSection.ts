"use client"

import { useEffect, useState } from "react"

// Tells the navbar which section of the home page is on screen and whether the page has
// been scrolled. ONE passive scroll listener serves both.
// - scrolled      : more than 60px down (the navbar pill gets a denser glass)
// - activeSection : the last section whose top is above the viewport top + 80px
// `sectionIds` are the ids of the sections, in page order. `enabled` is false off the home
// page, where there is nothing to track.
export function useActiveSection(sectionIds: string[], enabled: boolean) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState(sectionIds[0])

  // The ids never change; joined so the effect has a stable primitive dependency
  const idsKey = sectionIds.join(",")

  useEffect(() => {
    if (!enabled) return
    const ids = idsKey.split(",")

    const update = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      const position = y + 80
      // Walk the sections from the bottom of the page up: the first one already reached wins
      const reached = [...ids].reverse().find((id) => {
        const element = document.getElementById(id)
        return element !== null && position >= element.offsetTop
      })
      setActiveSection(reached ?? ids[0])
    }

    window.addEventListener("scroll", update, { passive: true })
    // First reading, on the next frame (never a state update inside the effect body)
    const frame = requestAnimationFrame(update)
    return () => {
      window.removeEventListener("scroll", update)
      cancelAnimationFrame(frame)
    }
  }, [enabled, idsKey])

  return { scrolled, activeSection }
}
