"use client"

import { useSyncExternalStore } from "react"
import {
  PHONE_MEDIA_QUERY,
  SERVICE_GALLERY_INITIAL_COUNT,
  TABLET_MEDIA_QUERY,
} from "@/constants/layout.constants"

// How many photos a service gallery shows before "Voir plus" (phone / tablet / desktop counts
// in layout.constants). Read with useSyncExternalStore: the server renders the desktop count,
// then the real one takes over without a hydration mismatch.
function subscribe(onChange: () => void) {
  const medias = [window.matchMedia(PHONE_MEDIA_QUERY), window.matchMedia(TABLET_MEDIA_QUERY)]
  medias.forEach((media) => media.addEventListener("change", onChange))
  return () => medias.forEach((media) => media.removeEventListener("change", onChange))
}

function getCount(): number {
  if (window.matchMedia(PHONE_MEDIA_QUERY).matches) return SERVICE_GALLERY_INITIAL_COUNT.phone
  if (window.matchMedia(TABLET_MEDIA_QUERY).matches) return SERVICE_GALLERY_INITIAL_COUNT.tablet
  return SERVICE_GALLERY_INITIAL_COUNT.desktop
}

export function useGalleryInitialCount(): number {
  return useSyncExternalStore(subscribe, getCount, () => SERVICE_GALLERY_INITIAL_COUNT.desktop)
}
