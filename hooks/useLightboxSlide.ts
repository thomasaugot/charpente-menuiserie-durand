"use client"

import { useEffect } from "react"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { slideLightboxPhoto } from "@/utils/animations/lightbox-reveal"

// Plays the photo slide of the viewer each time the photo changes, from the side the visitor
// is going (direction 1 forward, -1 back, 0 = just opened: the open reveal handles that one).
export function useLightboxSlide(dialogId: string, activeIndex: number, direction: number) {
  const { preference } = useMotionPreference()
  const reduced = preference === "reduced"

  useEffect(() => {
    return slideLightboxPhoto(dialogId, direction, reduced)
    // activeIndex is the trigger: a new photo is on screen
  }, [dialogId, activeIndex, direction, reduced])
}
