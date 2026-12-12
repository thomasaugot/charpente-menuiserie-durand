"use client"

import { SKIP_LINK_LABEL } from "@/constants/site.constants"
import { useSkipLink } from "@/hooks/useSkipLink"

// First focusable element of the page (before the navbar): lets keyboard users jump
// straight to the content. Screen-reader only until it takes keyboard focus.
export function SkipLink({ targetId }: { targetId: string }) {
  const handleClick = useSkipLink(targetId)

  return (
    <a
      href={`#${targetId}`}
      onClick={handleClick}
      className="keyboard-focus-ring text-body bg-surface text-text z-toast sr-only rounded-md px-4 py-3 shadow-lg focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
    >
      {SKIP_LINK_LABEL}
    </a>
  )
}
