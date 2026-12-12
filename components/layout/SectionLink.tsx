"use client"

import type { AnchorHTMLAttributes } from "react"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { useSectionLink } from "@/hooks/useSectionLink"

interface SectionLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> {
  // Id of the home page section to scroll to (without the "#")
  target: string
  // Called right after the click, e.g. to close the mobile menu
  onNavigate?: () => void
}

// A link to a section of the home page, usable from ANY page (the navbar is on every page).
// - On the home page: the href is "#section" and a plain click scrolls smoothly to it
//   (useSectionLink holds that behaviour).
// - On any other page: a TransitionLink to "/#section". The page crossfades to the home page
//   and PageShell scrolls to the section once it is in (its hash handling); onNavigate runs
//   after the navigation, as TransitionLink always does with its consumer's onClick.
// Both are TransitionLinks (house rule: every link goes through it); a "#section" href is
// left to our own click handler by TransitionLink.
export function SectionLink({ target, onNavigate, className = "", children, ...props }: SectionLinkProps) {
  const { isHome, handleClick } = useSectionLink(target, onNavigate)

  if (!isHome) {
    return (
      <TransitionLink href={`/#${target}`} onClick={onNavigate} className={`keyboard-focus-ring ${className}`} {...props}>
        {children}
      </TransitionLink>
    )
  }

  return (
    <TransitionLink href={`#${target}`} onClick={handleClick} className={`keyboard-focus-ring ${className}`} {...props}>
      {children}
    </TransitionLink>
  )
}
