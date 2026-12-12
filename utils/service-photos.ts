// no-unit-test: vitest is not installed in this project (no test script by decision, 2026-12)
// Which photos a service page shows where, decided from how many photos the service has.
import { SERVICE_HERO_MOSAIC_FIVE, SERVICE_HERO_MOSAIC_THREE } from "@/constants/service-hero.constants"
import type { ServiceHeroMosaic, ServiceProject } from "@/types/service"

// Every photo a service page can show, each once: the service's own photos first, then the
// photos of its real jobs. The hero mosaic draws from it too, so a service with only a few
// photos of its own still gets a full mosaic (Thomas, Dec 2026).
export function servicePhotoPool(images: string[], projects: ServiceProject[]): string[] {
  return [...new Set([...images, ...projects.flatMap((project) => project.images)])]
}

// Hero mosaic for this many photos: 5 tiles from 5 photos, 3 tiles from 3 or 4, none under 3
// (the hero then shows one large photo).
export function heroMosaic(pool: string[]): ServiceHeroMosaic | null {
  if (pool.length >= SERVICE_HERO_MOSAIC_FIVE.tiles.length) return SERVICE_HERO_MOSAIC_FIVE
  if (pool.length >= SERVICE_HERO_MOSAIC_THREE.tiles.length) return SERVICE_HERO_MOSAIC_THREE
  return null
}

// Photos shown in the hero: one per mosaic tile, or only the first photo without a mosaic.
export function heroPhotos(pool: string[]): string[] {
  const mosaic = heroMosaic(pool)
  return pool.slice(0, mosaic ? mosaic.tiles.length : 1)
}

// Photos of the "Toutes les photos" strip: the whole pool, the ones not in the hero first and
// the hero photos LAST, so a service with few photos still gets a full strip (Thomas, Dec 2026).
export function galleryPhotos(pool: string[]): string[] {
  const shown = heroPhotos(pool)
  return [...pool.filter((src) => !shown.includes(src)), ...shown]
}

// Cover of a job in "Nos chantiers": its first photo that is not already in the hero
// (falls back to its first photo when they all are).
export function projectCover(projectImages: string[], pool: string[]): string {
  const shown = heroPhotos(pool)
  return projectImages.find((src) => !shown.includes(src)) ?? projectImages[0]
}
