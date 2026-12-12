"use client"

import { useMotionPreference } from "@/hooks/useMotionPreference"

// Behaviour of the reduced-motion toggle (MotionToggle only draws it). Pressing it flips the
// site's own preference; MotionPreferenceContext keeps the choice in localStorage
// ("motion-preference"), so it survives the next visit (05-ANIMATIONS, three layers).
export function useMotionToggle() {
  const { preference, setPreference } = useMotionPreference()
  const isReduced = preference === "reduced"

  const toggle = () => {
    setPreference(isReduced ? "full" : "reduced")
  }

  return { isReduced, toggle }
}
