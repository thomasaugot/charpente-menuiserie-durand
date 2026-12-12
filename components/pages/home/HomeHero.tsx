"use client"

import Image from "next/image"
import { IconArrowRight, IconChevronDown } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initDelayedFadeIn } from "@/utils/animations/delayed-fade-in"
import { initSettleZoom } from "@/utils/animations/settle-zoom"
import { initStaggeredFadeUp } from "@/utils/animations/staggered-fade-up"

// First screen of the home page: full-height photo, a frosted card holding the h1 (the ONE h1
// of the page), the two calls to action, and a "Découvrir" scroll indicator.
export function HomeHero() {
  const { preference } = useMotionPreference()
  const reduced = preference === "reduced"
  const rootRef = useGSAPAnimations<HTMLElement>(
    () => ({
      critical: [
        (root) => initSettleZoom(root, reduced),
        (root) => initStaggeredFadeUp(root, reduced),
        (root) => initDelayedFadeIn(root, reduced),
      ],
    }),
    [preference],
  )

  return (
    <section
      ref={rootRef}
      id="home"
      aria-labelledby="home-title"
      className="relative flex h-screen w-full items-end overflow-hidden px-8 pb-16 md:px-16 lg:px-24 lg:pb-20"
    >
      {/* White veil over the photo */}
      <div aria-hidden="true" className="bg-paper/30 pointer-events-none absolute inset-0 z-0" />

      {/* Background photo, settling from a slight zoom */}
      <div data-anim="settle-zoom" aria-hidden="true" className="invisible absolute inset-0 -z-1">
        <Image
          src="/assets/images/home.webp"
          alt=""
          fill
          priority
          quality={85}
          sizes="100vw"
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA_URL}
          className="object-cover"
        />
      </div>

      {/* Frosted glass card */}
      <div className="border-paper/15 bg-paper/10 relative z-10 flex flex-col gap-6 rounded-2xl border px-12 py-10 backdrop-blur-md md:px-16 md:py-12">
        <p data-anim="stagger-item" className="text-label font-display text-text invisible">
          Charpente · Menuiserie · Ossature bois
        </p>

        <h1
          id="home-title"
          data-anim="stagger-item"
          className="text-hero-title gradient-text invisible text-left md:text-nowrap"
        >
          Charpente Menuiserie Durand
        </h1>

        <p data-anim="stagger-item" className="text-hero-subtitle text-text invisible">
          L&apos;expertise Bois au Service de vos Projets
        </p>

        <div data-anim="stagger-item" className="invisible mt-2 flex flex-wrap items-center gap-4">
          <TransitionLink
            href="/#contact"
            className="keyboard-focus-ring text-button bg-primary text-on-primary hover:bg-primary/85 inline-flex items-center gap-2 rounded-full px-7 py-3 font-mono uppercase shadow-lg transition-colors duration-300"
          >
            Demander un devis
          </TransitionLink>
          <TransitionLink
            href="/#about"
            className="keyboard-focus-ring text-button text-paper hover:text-primary inline-flex items-center gap-2 font-mono uppercase drop-shadow transition-colors duration-300"
          >
            Nos services
            <IconArrowRight size={16} />
          </TransitionLink>
        </div>
      </div>

      {/* Scroll indicator */}
      <TransitionLink
        href="/#about"
        data-anim="delayed-fade-in"
        aria-label="Découvrir nos services"
        className="keyboard-focus-ring text-text-muted hover:text-primary invisible absolute right-8 bottom-8 flex flex-col items-center gap-1 transition-colors duration-300 md:right-16 lg:right-24"
      >
        <span className="text-label">Découvrir</span>
        <IconChevronDown size={20} className="animate-bounce" />
      </TransitionLink>
    </section>
  )
}
