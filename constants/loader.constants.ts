// Minimum time the PageLoader stays on screen, in milliseconds, so it never flashes on a
// fast connection. The old site showed its loader for at least 400ms after fonts and the
// window "load" event; the house standard is 1800ms, which is too long for this site.
export const LOADER_MIN_DURATION_MS = 800
