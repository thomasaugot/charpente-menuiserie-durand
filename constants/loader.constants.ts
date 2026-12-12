// Minimum time the PageLoader stays on screen, in milliseconds: long enough for the two halves
// of the mark to slide together and be read before the screen splits open.
export const LOADER_MIN_DURATION_MS = 1500

// The brand mark alone (no company name under it), used by the loader
export const LOADER_MARK = { src: "/assets/images/brand/logo-durand-2024-sans-texte.png", width: 4074, height: 1443 }

// Geometry of the white channel between the black C and the orange D of the mark, measured on
// the image above: the channel crosses the middle of the mark (50% of its width) at 42% of its
// height, and runs at the same slope as the two diagonal arms (0.888, i.e. about 41.6 degrees,
// rising to the right). The loader splits the screen along this exact line.
export const LOADER_MARK_CHANNEL = { xRatio: 0.5, yRatio: 0.42, slope: 0.888 }
