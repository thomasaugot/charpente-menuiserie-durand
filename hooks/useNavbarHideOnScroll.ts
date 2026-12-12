"use client"

import { useEffect } from "react"
import { NAVBAR_HIDE_AFTER_PX, SITE_HEADER_ID } from "@/constants/navigation.constants"

// Hides the fixed header while scrolling down (past NAVBAR_HIDE_AFTER_PX) and brings it back
// on the first scroll up, the behaviour of the old site. Pattern of the build-navbar skill:
// one plain scroll listener mounted once, local variables (not refs, not state), transform in
// pixels set straight on the element, transition set in JS so it is there before the first
// scroll. The header is found by its id: no ref.
export function useNavbarHideOnScroll() {
  useEffect(() => {
    const header = document.getElementById(SITE_HEADER_ID)
    if (!header) return

    header.style.transition = "transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
    header.style.willChange = "transform"

    let lastScrollY = window.scrollY
    let isHidden = false

    const show = () => {
      if (!isHidden) return
      header.style.transform = "translateY(0)"
      isHidden = false
    }

    const hide = () => {
      if (isHidden) return
      header.style.transform = `translateY(-${header.offsetHeight}px)`
      isHidden = true
    }

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY < lastScrollY) show()
      else if (currentScrollY > lastScrollY && currentScrollY > NAVBAR_HIDE_AFTER_PX) hide()
      lastScrollY = currentScrollY
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", handleScroll)
      header.style.transform = ""
      header.style.transition = ""
      header.style.willChange = ""
    }
  }, [])
}
