"use client"

import type { MouseEvent } from "react"

// First focusable element of the page (before the navbar): lets keyboard users jump
// straight to the content. Hidden until focused (.skip-link in accessibility.css).
export function SkipLink({ targetId }: { targetId: string }) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(targetId)
    if (!target) return
    event.preventDefault()
    // <main> is tabIndex -1: focus moves there without scrolling the page by itself
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <a href={`#${targetId}`} onClick={handleClick} className="skip-link keyboard-focus-ring">
      Aller au contenu principal
    </a>
  )
}
