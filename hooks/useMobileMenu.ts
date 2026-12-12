"use client"

import { useEffect, useState } from "react"
import { DESKTOP_MEDIA_QUERY } from "@/constants/layout.constants"

// State of the mobile menu: isOpen = the dialog is open.
// Growing the window past lg while the menu is open closes it: the desktop navbar takes
// over, and a modal <dialog> hidden by CSS would otherwise keep the page inert.
export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const openMenu = () => setIsOpen(true)
  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    if (!isOpen) return
    const media = window.matchMedia(DESKTOP_MEDIA_QUERY)
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false)
    }
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [isOpen])

  return { isOpen, openMenu, closeMenu }
}
