// no-unit-test: vitest is not installed in this project (no test script by decision, 2026-12)
// Layout of the home gallery "bento" grid: every 8 photos the pattern repeats,
// with a large 2x2 tile first and a wide 2x1 tile fourth.

// Tailwind grid-span classes of the photo at `index` in the grid.
export function getBentoClass(index: number): string {
  const pattern = index % 8
  if (pattern === 0) return "col-span-2 row-span-2"
  if (pattern === 3) return "col-span-2"
  return ""
}

// `sizes` attribute for next/image: the large tiles cover twice the width of the small ones.
export function getBentoSizes(index: number): string {
  const pattern = index % 8
  if (pattern === 0 || pattern === 3) {
    return "(max-width: 767px) 100vw, (max-width: 1023px) 66vw, 50vw"
  }
  return "(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
}
