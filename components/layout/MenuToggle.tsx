"use client"

import { Button } from "@/components/ui/Button"

interface MenuToggleProps {
  isOpen: boolean
  onToggle: () => void
  // id of the mobile menu dialog this button opens
  controlsId: string
}

// The round hamburger button pinned at the top-right on phones and tablets. The three bars
// turn into a cross while the menu is open. One is shown over the page (to open), a second
// one inside the open menu at the exact same spot (to close): the dialog covers the first.
export function MenuToggle({ isOpen, onToggle, controlsId }: MenuToggleProps) {
  return (
    <Button
      variant="bare"
      size="none"
      onClick={onToggle}
      aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      className="z-nav bg-paper/90 border-text/10 fixed top-5 right-5 size-12 rounded-full border shadow-md backdrop-blur-sm"
    >
      <span aria-hidden="true" className="relative flex h-3.5 w-5 flex-col justify-between">
        <span
          className={`bg-primary block h-0.5 rounded-full transition-all duration-300 ${isOpen ? "translate-y-1.5 rotate-45" : ""}`}
        />
        <span
          className={`bg-primary block h-0.5 rounded-full transition-all duration-300 ${isOpen ? "scale-x-0 opacity-0" : ""}`}
        />
        <span
          className={`bg-primary block h-0.5 rounded-full transition-all duration-300 ${isOpen ? "-translate-y-1.5 -rotate-45" : ""}`}
        />
      </span>
    </Button>
  )
}
