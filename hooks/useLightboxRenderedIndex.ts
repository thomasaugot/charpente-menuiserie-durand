"use client"

import { useState } from "react"

// Which photo the lightbox draws, as opposed to which photo the parent asks for:
// - the parent sets activeIndex to null at once on close, but the photo must stay on screen
//   while the dialog fades out, so renderedIndex lags behind and is cleared by handleClosed
//   (called by the Modal once the fade is over)
// - during that closing fade the viewer is still mounted: its arrow keys and swipes must not
//   reopen the lightbox, so handleChange ignores them
export function useLightboxRenderedIndex(activeIndex: number | null, onChange: (index: number) => void) {
  const [renderedIndex, setRenderedIndex] = useState<number | null>(null)
  // Adjusting state while rendering (React's documented pattern for a value derived from a
  // prop that must also outlive it): no effect, no extra render pass
  if (activeIndex !== null && activeIndex !== renderedIndex) setRenderedIndex(activeIndex)

  const handleChange = (index: number) => {
    if (activeIndex === null) return
    onChange(index)
  }

  const handleClosed = () => setRenderedIndex(null)

  return { renderedIndex, handleChange, handleClosed }
}
