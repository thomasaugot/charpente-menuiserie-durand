"use client"

import type { MouseEvent } from "react"
import { usePathname } from "next/navigation"
import { useScroll } from "@/hooks/useScroll"
import { isHomePath } from "@/utils/path"

// Behaviour of a link to a section of the home page (SectionLink only draws it):
// - isHome: on the home page the link scrolls to the section; elsewhere it loads "/#section"
// - handleClick (home page only): a plain click scrolls smoothly through useScroll(), the only
//   sanctioned way to move the page (Lenis owns the scroll on desktop). Modified clicks (new
//   tab, new window) keep their native behaviour.
export function useSectionLink(target: string, onNavigate?: () => void) {
  const { scrollToElement } = useScroll()
  const isHome = isHomePath(usePathname())

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onNavigate?.()
    const section = document.getElementById(target)
    // Next frame: a menu closing in onNavigate gives the page its scroll back first
    if (section) requestAnimationFrame(() => scrollToElement(section))
  }

  return { isHome, handleClick }
}
