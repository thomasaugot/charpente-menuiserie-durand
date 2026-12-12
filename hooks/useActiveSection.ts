"use client"

import { useEffect, useState } from "react"
import { ACTIVE_SECTION_OFFSET_PX } from "@/constants/layout.constants"

// Tells the navbar which section of the home page is on screen (one passive scroll listener).
// - activeSection : the last section whose top is above the viewport top + ACTIVE_SECTION_OFFSET_PX
// `sectionIds` are the ids of the sections, in page order. `enabled` is false off the home
// page, where there is nothing to track.
export function useActiveSection(sectionIds: string[], enabled: boolean) {
  const [activeSection, setActiveSection] = useState(sectionIds[0])

  // The ids never change; joined so the effect has a stable primitive dependency
  const idsKey = sectionIds.join(",")

  useEffect(() => {
    if (!enabled) return
    const ids = idsKey.split(",")

    const update = () => {
      const y = window.scrollY
      const position = y + ACTIVE_SECTION_OFFSET_PX
      // Walk the sections from the bottom of the page up: the first one already reached wins
      const reached = [...ids].reverse().find((id) => {
        const element = document.getElementById(id)
        return element !== null && position >= element.offsetTop
      })
      setActiveSection(reached ?? ids[0])
    }

    // requestAnimationFrame throttle (06-TRANSITIONS, Navbar): at most one reading per frame,
    // however many scroll events fire in it
    let pending = false
    const onScroll = () => {
      if (pending) return
      pending = true
      requestAnimationFrame(() => {
        pending = false
        update()
      })
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    // First reading, on the next frame (never a state update inside the effect body)
    const frame = requestAnimationFrame(update)
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [enabled, idsKey])

  return { activeSection }
}
