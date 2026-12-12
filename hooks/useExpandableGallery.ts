"use client"

import { useState } from "react"
import { useGalleryInitialCount } from "@/hooks/useGalleryInitialCount"

// The photo grid of a service page: a few photos first (3 on phones, 6 on tablets, 8 on a
// computer), "Voir plus" shows them all, "Voir moins" goes back.
// - initialCount : how many photos show from the start (they scroll-reveal; the rest appear at once)
// - visibleImages: the photos to draw now
// - canExpand    : false when every photo already fits in the first batch (no button then)
export function useExpandableGallery(images: string[]) {
  const initialCount = useGalleryInitialCount()
  const [isExpanded, setIsExpanded] = useState(false)

  const visibleImages = isExpanded ? images : images.slice(0, initialCount)

  return {
    initialCount,
    visibleImages,
    isExpanded,
    canExpand: images.length > initialCount,
    expand: () => setIsExpanded(true),
    collapse: () => setIsExpanded(false),
  }
}
