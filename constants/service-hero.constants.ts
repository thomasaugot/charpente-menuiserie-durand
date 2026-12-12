// The five photo tiles of the service page hero (when the service has 5 photos or more):
// a large 2x2 tile, three small ones, and a wide one. `index` is the photo shown in the tile.
export const SERVICE_HERO_TILES = [
  { index: 0, className: "col-span-2 row-span-2", sizes: "(max-width: 1023px) 66vw, 32vw", priority: true },
  { index: 1, className: "col-span-1 row-span-1", sizes: "(max-width: 1023px) 33vw, 16vw", priority: false },
  { index: 2, className: "col-span-1 row-span-1", sizes: "(max-width: 1023px) 33vw, 16vw", priority: false },
  { index: 3, className: "col-span-1 row-span-1", sizes: "(max-width: 1023px) 33vw, 16vw", priority: false },
  { index: 4, className: "col-span-2 row-span-1", sizes: "(max-width: 1023px) 66vw, 32vw", priority: false },
]
