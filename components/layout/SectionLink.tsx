"use client"

import type { AnchorHTMLAttributes, MouseEvent } from "react"
import { useScroll } from "@/hooks/useScroll"

interface SectionLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> {
  // Id of the home page section to scroll to (without the "#")
  target: string
  // Called right after the click, e.g. to close the mobile menu
  onNavigate?: () => void
}

// A link to a section of the home page. The href stays a real "#anchor" (works without
// JavaScript, can be opened in a new tab), but a plain click scrolls smoothly through
// useScroll(), the only sanctioned way to move the page (Lenis owns the scroll on desktop).
export function SectionLink({ target, onNavigate, className = "", children, ...props }: SectionLinkProps) {
  const { scrollToElement } = useScroll()

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // New tab / new window clicks keep their native behaviour
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onNavigate?.()
    const section = document.getElementById(target)
    // Next frame: a menu closing in onNavigate gives the page its scroll back first
    if (section) requestAnimationFrame(() => scrollToElement(section))
  }

  return (
    <a href={`#${target}`} onClick={handleClick} className={`keyboard-focus-ring ${className}`} {...props}>
      {children}
    </a>
  )
}
