"use client"

import Image from "next/image"
import { usePageLoader } from "@/hooks/usePageLoader"
import { LOADER_MARK } from "@/constants/loader.constants"
import { FIRM_NAME } from "@/constants/site.constants"
import { LOADER_LABELS } from "@/constants/ui.constants"

// Panel classes: both cover the screen and hold the mark at the same place; the animation clips
// them along the diagonal channel of the mark, so one shows the black C, the other the orange D.
// Twice the screen in each direction (-inset-1/2, mark still centred): sliding them never
// uncovers the screen edges, only the diagonal gap between the two halves shows the ground.
const PANEL_CLASSES = "bg-bg absolute -inset-1/2 flex items-center justify-center px-6"

// Full-screen overlay of the INITIAL load only (later navigations are a content crossfade).
// Built from the logo itself: the C/D mark is two pieces whose diagonal arms run parallel with
// a white channel between them. The C slides into place first, then the D slides along the
// diagonal and fits against it (like setting one piece of a joint, then the other), over a mid
// grey ground so the white halves and the closing gap are clearly seen; then the screen splits along the
// very same channel and the two halves pull apart, the page already starting its entrance. No illustration, no photo, nothing loops.
// Mounted once in Providers, as a sibling of PageShell. usePageLoader owns its life and calls
// markLoaderGone(), which unlocks every entrance animation gated on `loaderGone`.
export function PageLoader() {
  const visible = usePageLoader()

  if (!visible) return null

  return (
    <div id="page-loader" role="status" aria-label={LOADER_LABELS.status} className="z-loader bg-bg fixed inset-0 overflow-hidden">
      {/* Mid grey ground (charcoal at 30% over the white base), seen only in the gap while the
          halves close; removed with the base when the screen splits */}
      <div id="page-loader-ground" aria-hidden="true" className="bg-text/30 absolute inset-0" />
      {/* Panels: visible from the first paint (found by data-loader-panel, not data-anim) */}
      {(["c", "d"] as const).map((half) => (
        <div key={half} data-loader-panel={half} className={PANEL_CLASSES}>
          <div data-anim="loader-mark" className="invisible">
            <Image
              src={LOADER_MARK.src}
              alt={half === "c" ? FIRM_NAME : ""}
              width={LOADER_MARK.width}
              height={LOADER_MARK.height}
              className="h-auto w-64 md:w-[26rem]"
              preload
            />
          </div>
        </div>
      ))}
    </div>
  )
}
