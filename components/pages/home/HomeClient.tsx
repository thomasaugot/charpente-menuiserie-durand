"use client"

import dynamic from "next/dynamic"
import { HomeHero } from "@/components/pages/home/HomeHero"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { initScrollReveal, initScrollRevealColumns, initScrollRevealFromLeft } from "@/utils/animations/scroll-reveal"
import { initSettleZoom } from "@/utils/animations/settle-zoom"
import { initStaggeredFadeUpDelayed } from "@/utils/animations/staggered-fade-up"

// Everything below the first screen is loaded as separate chunks (still rendered on the
// server: the HTML is complete, only the JavaScript arrives later). The hero is the first
// screen: imported statically (14-PERFORMANCE).
const HomeAbout = dynamic(() => import("@/components/pages/home/HomeAbout").then((m) => m.HomeAbout))
const HomeStats = dynamic(() => import("@/components/pages/home/HomeStats").then((m) => m.HomeStats))
const HomeServices = dynamic(() => import("@/components/pages/home/HomeServices").then((m) => m.HomeServices))
const HomeProjects = dynamic(() => import("@/components/pages/home/HomeProjects").then((m) => m.HomeProjects))
const HomeTestimonials = dynamic(() =>
  import("@/components/pages/home/HomeTestimonials").then((m) => m.HomeTestimonials),
)
const HomeEngagements = dynamic(() =>
  import("@/components/pages/home/HomeEngagements").then((m) => m.HomeEngagements),
)
const HomeContact = dynamic(() => import("@/components/pages/home/HomeContact").then((m) => m.HomeContact))

// Client side of the home page (PageClient pattern, 04-CLIENT_SERVER): renders the sections
// in the order of the old site (cmdurand-2.0), with no content props (each section reads its
// own constants). Page readiness is handled once by PageShell, never here.
export function HomeClient() {
  // The page's animations (05-ANIMATIONS), the ONLY call of the page. Inits passed directly,
  // each finds its targets by data-anim.
  // critical: the hero entrance (photo settle-zoom, text stagger-item).
  // timeout: the reveals below the first screen (scroll-reveal, -left, -columns).
  useGSAPAnimations(() => ({
    critical: [initSettleZoom, initStaggeredFadeUpDelayed],
    timeout: [initScrollRevealFromLeft, initScrollReveal, initScrollRevealColumns],
  }))

  return (
    <>
      <HomeHero />
      <HomeAbout />
      {/* <HomeStats /> */}
      <HomeServices />
      <HomeProjects />
      <HomeTestimonials />
      {/* <HomeEngagements /> */}
      <HomeContact />
    </>
  )
}