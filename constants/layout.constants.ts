// Breakpoints and thresholds read by hooks and components (never typed inline).
// The widths are Tailwind's own breakpoints in rem: md = 48rem, lg = 64rem. "Below md" is
// written 47.99rem (min/max-width is understood by every browser, the newer `width <` is not).

// From this width the desktop navbar replaces the mobile menu (Tailwind `lg`)
export const DESKTOP_MEDIA_QUERY = "(min-width: 64rem)"
export const PHONE_MEDIA_QUERY = "(max-width: 47.99rem)"
export const TABLET_MEDIA_QUERY = "(max-width: 63.99rem)"

// A section counts as "on screen" once its top is this many px under the top of the window
export const ACTIVE_SECTION_OFFSET_PX = 80

// Lightbox: horizontal distance (px) a finger must travel to count as a swipe
export const SWIPE_THRESHOLD_PX = 50

// Service page gallery: photos shown before "Voir plus", per screen size
export const SERVICE_GALLERY_INITIAL_COUNT = { phone: 3, tablet: 6, desktop: 8 }
