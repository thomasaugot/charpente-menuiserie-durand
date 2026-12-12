"use client"

import { Button } from "@/components/ui/Button"
import { NAV_LABELS } from "@/constants/navigation.constants"

interface MenuToggleProps {
  isOpen: boolean
  onToggle: () => void
  // id of the mobile menu dialog this button opens
  controlsId: string
}

// The three-bar hamburger of the old site, at the right of the glass bar below lg. The bars
// turn into a cross while the menu is open. One sits in the navbar (to open), a second one in
// the open menu's own top row at the same spot (to close): the dialog covers the first.
export function MenuToggle({ isOpen, onToggle, controlsId }: MenuToggleProps) {
  return (
    <Button
      variant="bare"
      size="none"
      onClick={onToggle}
      aria-label={isOpen ? NAV_LABELS.closeMenu : NAV_LABELS.openMenu}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      className="flex flex-col items-center justify-center gap-1 p-2 lg:hidden"
    >
      <span
        aria-hidden="true"
        className={`bg-text block h-0.5 w-6 transition-[transform,opacity] duration-300 ${isOpen ? "translate-y-1.5 rotate-45" : ""}`}
      />
      <span
        aria-hidden="true"
        className={`bg-text block h-0.5 w-6 transition-opacity duration-300 ${isOpen ? "opacity-0" : ""}`}
      />
      <span
        aria-hidden="true"
        className={`bg-text block h-0.5 w-6 transition-[transform,opacity] duration-300 ${isOpen ? "-translate-y-1.5 -rotate-45" : ""}`}
      />
    </Button>
  )
}
