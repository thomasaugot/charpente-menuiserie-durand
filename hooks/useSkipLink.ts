"use client"

import type { MouseEvent } from "react"
import { skipToContent } from "@/utils/skip-to-content"

// Click behaviour of SkipLink (the component only renders the <a>): focus and scroll to the
// target; when the target is missing, the link keeps its native "#id" jump.
export function useSkipLink(targetId: string) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (skipToContent(targetId)) event.preventDefault()
  }

  return handleClick
}
