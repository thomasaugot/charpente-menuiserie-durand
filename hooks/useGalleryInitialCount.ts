"use client"

import { useSyncExternalStore } from "react"

// How many photos a service gallery shows before "Voir plus": 3 on phones, 6 on tablets, 8 on desktop.
// Read with useSyncExternalStore: the server renders the desktop count, then the real one
// takes over without a hydration mismatch.
const PHONE_QUERY = "(max-width: 767px)"
const TABLET_QUERY = "(max-width: 1023px)"

function subscribe(onChange: () => void) {
  const medias = [window.matchMedia(PHONE_QUERY), window.matchMedia(TABLET_QUERY)]
  medias.forEach((media) => media.addEventListener("change", onChange))
  return () => medias.forEach((media) => media.removeEventListener("change", onChange))
}

function getCount(): number {
  if (window.matchMedia(PHONE_QUERY).matches) return 3
  if (window.matchMedia(TABLET_QUERY).matches) return 6
  return 8
}

export function useGalleryInitialCount(): number {
  return useSyncExternalStore(subscribe, getCount, () => 8)
}
