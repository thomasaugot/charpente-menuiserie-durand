"use client"

import Image from "next/image"
import { useState } from "react"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { HOME_SERVICES, SERVICE_PANEL_LAYOUTS } from "@/constants/home-services.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initPopInPanels, initPopOutPanels } from "@/utils/animations/pop-in-panels"

// The three photos scattered on the right of the services list (large screens only).
// They change with the service hovered: the three current photos leave (0.2s), then the
// three new ones pop in.
export function HomeServicePanels({ activeIndex }: { activeIndex: number }) {
  const { preference } = useMotionPreference()
  // Service whose photos are really on screen. It follows activeIndex (the hovered service)
  // once the outgoing photos have left.
  const [shownIndex, setShownIndex] = useState(activeIndex)
  const active = HOME_SERVICES[shownIndex]
  const layouts = SERVICE_PANEL_LAYOUTS[shownIndex % SERVICE_PANEL_LAYOUTS.length]

  // Next service: its photos are fetched in advance so switching feels instant
  const nextIndex = (shownIndex + 1) % HOME_SERVICES.length
  const nextLayouts = SERVICE_PANEL_LAYOUTS[nextIndex % SERVICE_PANEL_LAYOUTS.length]

  const rootRef = useGSAPAnimations<HTMLDivElement>(
    () => ({
      critical: [
        (root) =>
          activeIndex !== shownIndex
            ? initPopOutPanels(root, preference === "reduced", () => setShownIndex(activeIndex))
            : initPopInPanels(root, preference === "reduced"),
      ],
    }),
    [activeIndex, shownIndex, preference],
  )

  return (
    <div ref={rootRef} aria-hidden="true" className="relative hidden min-h-130 w-1/2 lg:block xl:min-h-145">
      {layouts.map((layout, index) => (
        <div
          // New key on every service: React remounts the frame, so it starts hidden again
          key={`${shownIndex}-${index}`}
          data-anim="pop-panel"
          className={`invisible absolute overflow-hidden shadow-2xl ${layout.frameClassName}`}
        >
          <Image
            src={active.panels[index]}
            alt=""
            fill
            quality={85}
            sizes={layout.sizes}
            className={`object-cover ${layout.objectClassName}`}
            placeholder="blur"
            blurDataURL={IMAGE_BLUR_DATA_URL}
            priority={shownIndex === 0 && index === 0}
          />
        </div>
      ))}

      {HOME_SERVICES[nextIndex].panels.map((src, index) => (
        <div key={src} className="pointer-events-none invisible fixed top-0 left-0 size-px overflow-hidden">
          <Image src={src} alt="" fill sizes={nextLayouts[index]?.sizes ?? "34vw"} priority />
        </div>
      ))}
    </div>
  )
}
