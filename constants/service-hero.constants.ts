import type { ServiceHeroMosaic } from "@/types/service"

// Photo mosaics of the service page hero, picked by how many photos the service has (its own
// photos plus its jobs' photos, utils/service-photos.ts). `grid` is the mosaic's grid, each
// tile's `index` is the photo it shows. Under 3 photos the hero shows one large photo.

// 5 photos or more: a large 2x2 tile, three small ones and a wide one
export const SERVICE_HERO_MOSAIC_FIVE: ServiceHeroMosaic = {
  grid: "grid-cols-3 grid-rows-3",
  tiles: [
    { index: 0, className: "col-span-2 row-span-2", sizes: "(max-width: 1023px) 66vw, 32vw", preload: true },
    { index: 1, className: "col-span-1 row-span-1", sizes: "(max-width: 1023px) 33vw, 16vw", preload: false },
    { index: 2, className: "col-span-1 row-span-1", sizes: "(max-width: 1023px) 33vw, 16vw", preload: false },
    { index: 3, className: "col-span-1 row-span-1", sizes: "(max-width: 1023px) 33vw, 16vw", preload: false },
    { index: 4, className: "col-span-2 row-span-1", sizes: "(max-width: 1023px) 66vw, 32vw", preload: false },
  ],
}

// 3 or 4 photos: one large tile and two stacked beside it
export const SERVICE_HERO_MOSAIC_THREE: ServiceHeroMosaic = {
  grid: "grid-cols-3 grid-rows-2",
  tiles: [
    { index: 0, className: "col-span-2 row-span-2", sizes: "(max-width: 1023px) 66vw, 32vw", preload: true },
    { index: 1, className: "col-span-1 row-span-1", sizes: "(max-width: 1023px) 33vw, 16vw", preload: false },
    { index: 2, className: "col-span-1 row-span-1", sizes: "(max-width: 1023px) 33vw, 16vw", preload: false },
  ],
}
