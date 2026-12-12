"use client"

// Animations of the initial PageLoader, built on the geometry of the C/D mark (see
// constants/loader.constants.ts). Two full-screen panels hold the mark at the same place and
// are clipped along the line of the white channel between the C and the D:
// - in: the C panel is set in place first (from down-left), then the D panel slides in from
//   up-right along the channel's diagonal and fits against it, so the mark assembles like a joint
// - out: the D leaves first, then the C, each sliding back along the diagonal it came in on
//   while pulling away from the channel line, so the screen opens along the logo's own gap
//   with a shear (1.2s), each piece of the mark growing a little as it goes (depth); onOpening fires as they start, so the page's own entrance
//   plays while it is being uncovered
// Reduced motion (system setting or the site's own toggle): the assembled mark at once, then
// a short fade. Every init builds its tweens in a gsap.matchMedia() and RETURNS ITS OWN CLEANUP.
import { gsap } from "@/lib/gsap"
import { LOADER_MARK_CHANNEL } from "@/constants/loader.constants"

// Two complementary conditions: matchMedia only runs the setup while one of them matches,
// so exactly one always does, and the setup re-runs if the system setting changes.
const MOTION_CONDITIONS = {
  motionAllowed: "(prefers-reduced-motion: no-preference)",
  reducedBySystem: "(prefers-reduced-motion: reduce)",
}

// Unit vectors of the channel line: `along` runs up the diagonal to the right, `away` is
// perpendicular to it, pointing down-right (from the C side to the D side)
function channelVectors() {
  const length = Math.hypot(1, LOADER_MARK_CHANNEL.slope)
  return {
    along: { x: 1 / length, y: -LOADER_MARK_CHANNEL.slope / length },
    away: { x: LOADER_MARK_CHANNEL.slope / length, y: 1 / length },
  }
}

// Clips the two panels along the channel line, measured from where the mark sits on screen.
// The C panel keeps everything above-left of the line, the D panel everything below-right.
function clipPanelsAlongChannel(): { c: HTMLElement; d: HTMLElement } | null {
  const c = document.querySelector<HTMLElement>("[data-loader-panel='c']")
  const d = document.querySelector<HTMLElement>("[data-loader-panel='d']")
  const mark = c?.querySelector<HTMLElement>("[data-anim='loader-mark']")
  if (!c || !d || !mark) return null
  const box = mark.getBoundingClientRect()
  // The panels are larger than the screen: work in the panel's own coordinates
  const panel = c.getBoundingClientRect()
  // A point of the channel, in the panel's coordinates
  const px = box.left - panel.left + box.width * LOADER_MARK_CHANNEL.xRatio
  const py = box.top - panel.top + box.height * LOADER_MARK_CHANNEL.yRatio
  const height = panel.height
  // Where the line meets the top and the bottom of the panel (y = py - slope * (x - px))
  const topX = px + py / LOADER_MARK_CHANNEL.slope
  const bottomX = px - (height - py) / LOADER_MARK_CHANNEL.slope
  // The two halves overlap by a pixel each side of the line (white on white, invisible), so
  // no hairline seam shows along the closed joint
  const overlap = 1
  gsap.set(c, {
    clipPath: `polygon(-200% 0px, ${topX + overlap}px 0px, ${bottomX + overlap}px ${height}px, -200% ${height}px)`,
  })
  gsap.set(d, {
    clipPath: `polygon(${topX - overlap}px 0px, 300% 0px, 300% ${height}px, ${bottomX - overlap}px ${height}px)`,
  })
  return { c, d }
}

// Plays on mount: the two halves slide together along the diagonal.
export function initLoader(reducedByUser: boolean): () => void {
  const mm = gsap.matchMedia()
  mm.add(MOTION_CONDITIONS, (context) => {
    const { reducedBySystem } = context.conditions ?? {}
    const marks = document.querySelectorAll("[data-anim='loader-mark']")
    const panels = clipPanelsAlongChannel()
    gsap.set(marks, { autoAlpha: 1 })
    if (reducedByUser || reducedBySystem || !panels) return
    const { along } = channelVectors()
    const offset = Math.min(window.innerWidth, 900) * 0.28
    gsap
      .timeline({ delay: 0.1 })
      // the C is set in place first
      .fromTo(panels.c, { x: -along.x * offset, y: -along.y * offset }, { x: 0, y: 0, duration: 0.7, ease: "expo.out" })
      // then the D slides along the diagonal and fits against it, faster and firmer
      .fromTo(
        panels.d,
        { x: along.x * offset, y: along.y * offset },
        { x: 0, y: 0, duration: 0.55, ease: "power4.out" },
        0.35,
      )
  })
  return () => mm.revert()
}

// Splits the screen along the channel: the overlay's own ground goes, the two panels pull
// apart (0.85s). onOpening runs as they start (it unlocks the page's entrance), onComplete
// once they are gone (it unmounts the loader).
export function exitLoader(reducedByUser: boolean, onOpening: () => void, onComplete: () => void): () => void {
  const mm = gsap.matchMedia()
  mm.add(MOTION_CONDITIONS, (context) => {
    const { reducedBySystem } = context.conditions ?? {}
    const overlay = document.getElementById("page-loader")
    const panels = clipPanelsAlongChannel()
    if (reducedByUser || reducedBySystem || !overlay || !panels) {
      gsap.to(overlay, { autoAlpha: 0, duration: 0.25, ease: "power2.out", onStart: onOpening, onComplete })
      return
    }
    const { along, away } = channelVectors()
    const distance = Math.hypot(window.innerWidth, window.innerHeight)
    // Each half leaves the way it came in (back along the diagonal) while pulling away from the
    // channel, so the joint is drawn apart and the gap opens with a shear
    const exitX = (away.x + along.x * 0.6) * distance
    const exitY = (away.y + along.y * 0.6) * distance
    // The ground under the panels (white base + grey tint) would fill the opening gap: remove it
    gsap.set(overlay, { backgroundColor: "transparent" })
    gsap.set(document.getElementById("page-loader-ground"), { autoAlpha: 0 })
    gsap
      .timeline({ onStart: onOpening, onComplete })
      // last in, first out: the D leaves first, the C a beat later (slow enough to see the shear)
      .to(panels.d, { x: exitX, y: exitY, duration: 1.2, ease: "expo.inOut" }, 0)
      .to(panels.c, { x: -exitX, y: -exitY, duration: 1.2, ease: "expo.inOut" }, 0.1)
      // depth: each piece of the mark grows a little as its half slides away, as if it came
      // toward the viewer while the gap opens
      .to("[data-anim='loader-mark']", { scale: 1.15, duration: 1.2, ease: "power2.in" }, 0)
  })
  return () => mm.revert()
}
