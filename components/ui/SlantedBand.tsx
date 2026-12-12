interface SlantedBandProps {
  // Colour, position, size and flip of the band, set by the section that shows it
  className: string
}

// Slanted parallelogram band at the edge of a home section (orange or dark), the look of the
// old site. Purely decorative: hidden from screen readers and never catches the pointer.
// Its shape is the clip-band utility (base.css, shape in theme.css).
export function SlantedBand({ className }: SlantedBandProps) {
  return <div aria-hidden="true" className={`clip-band pointer-events-none absolute z-20 overflow-hidden ${className}`} />
}
