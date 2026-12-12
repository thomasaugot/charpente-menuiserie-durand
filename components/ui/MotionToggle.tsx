"use client"

import { Button } from "@/components/ui/Button"
import { MOTION_TOGGLE_LABEL } from "@/constants/motion.constants"
import { useMotionToggle } from "@/hooks/useMotionToggle"

interface MotionToggleProps {
  className?: string
}

// Visible switch for the site's own reduced-motion setting (05-ANIMATIONS layer 2, 08
// checklist "App toggle works and persists"). A toggle button: aria-pressed tells screen
// readers its state, the drawn track and knob show it on screen. Sits on the dark footer.
export function MotionToggle({ className = "" }: MotionToggleProps) {
  const { isReduced, toggle } = useMotionToggle()

  return (
    <Button
      variant="bare"
      aria-pressed={isReduced}
      onClick={toggle}
      className={`text-body-sm font-display text-paper/80 hover:text-paper gap-3 rounded-full transition-colors duration-200 ${className}`}
    >
      {MOTION_TOGGLE_LABEL}
      {/* The switch itself: the track turns primary and the knob slides right when on */}
      <span
        aria-hidden="true"
        className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors duration-200 ${
          isReduced ? "bg-primary" : "bg-paper/20"
        }`}
      >
        <span
          className={`bg-paper size-4 rounded-full transition-transform duration-200 ${
            isReduced ? "translate-x-5" : "translate-x-1"
          }`}
        />
      </span>
    </Button>
  )
}
