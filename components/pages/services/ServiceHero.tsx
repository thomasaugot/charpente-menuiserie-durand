"use client"

import Image from "next/image"
import { IconArrowLeft, IconPhone } from "@/components/ui/Icons"
import { Button } from "@/components/ui/Button"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { PHONE_DISPLAY, PHONE_RAW } from "@/constants/contact.constants"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { SERVICE_HERO_TILES } from "@/constants/service-hero.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initSlideInSides } from "@/utils/animations/slide-in-sides"

interface ServiceHeroProps {
  title: string
  description: string
  images: string[]
  // Opens the lightbox on the photo at this index
  openZoom: (index: number) => void
}

// Top of a service page: back link, the h1 (the ONE h1 of the page) with its description and
// quote/phone buttons on the left, and the service photos on the right (a 5-tile mosaic, or a
// single large photo when the service has fewer than 5).
export function ServiceHero({ title, description, images, openZoom }: ServiceHeroProps) {
  const { preference } = useMotionPreference()
  const rootRef = useGSAPAnimations<HTMLElement>(
    () => ({ critical: [(root) => initSlideInSides(root, preference === "reduced")] }),
    [preference],
  )

  // The title starts with a big orange initial
  const firstLetter = title[0]
  const restOfTitle = title.slice(1)

  return (
    <section
      ref={rootRef}
      aria-labelledby="service-title"
      className="mx-auto w-full max-w-350 px-6 pt-28 pb-16 md:px-12 lg:px-20"
    >
      <TransitionLink
        href="/"
        className="keyboard-focus-ring text-body font-display text-text/70 hover:text-primary mb-10 inline-flex items-center gap-2 tracking-widest uppercase transition-colors duration-200"
      >
        <IconArrowLeft size={11} />
        Retour a l&apos;accueil
      </TransitionLink>

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
        {/* Left: title + description + calls to action */}
        <div data-anim="slide-in-left" className="invisible flex flex-col gap-6">
          <p className="text-label font-display text-primary/90">Nos services</p>
          <h1 id="service-title" aria-label={title} className="text-section-title text-text">
            <span aria-hidden="true" className="text-initial text-primary">{firstLetter}</span>
            <span aria-hidden="true">{restOfTitle}</span>
          </h1>
          <p className="text-body font-display text-text/90">{description}</p>
          <div className="flex flex-col gap-2 pt-2">
            <TransitionLink
              href="/#contact"
              className="keyboard-focus-ring text-button font-display bg-primary text-on-primary hover:bg-primary-hover rounded-full px-8 py-4 text-center transition-all duration-200 active:scale-95"
            >
              Demander un Devis
            </TransitionLink>
            <a
              href={`tel:${PHONE_RAW}`}
              className="keyboard-focus-ring text-body font-display text-text/75 hover:text-primary flex items-center justify-center gap-2 py-2 transition-colors duration-200"
            >
              <IconPhone size={12} className="text-primary" />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Right: photos */}
        {images.length >= 5 ? (
          <div
            data-anim="slide-in-right"
            className="invisible grid h-95 grid-cols-3 grid-rows-3 gap-2 lg:h-125"
          >
            {SERVICE_HERO_TILES.map((tile) => (
              <Button
                key={tile.index}
                variant="bare"
                size="none"
                onClick={() => openZoom(tile.index)}
                aria-label={`Agrandir la photo ${tile.index + 1} : ${title}`}
                className={`${tile.className} relative overflow-hidden rounded-2xl shadow-lg`}
              >
                <Image
                  src={images[tile.index]}
                  alt={title}
                  fill
                  sizes={tile.sizes}
                  className="object-cover"
                  priority={tile.priority}
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR_DATA_URL}
                />
              </Button>
            ))}
          </div>
        ) : (
          <div
            data-anim="slide-in-right"
            className="invisible relative aspect-[20/13] w-full overflow-hidden rounded-2xl shadow-lg"
          >
            <Button
              variant="bare"
              size="none"
              onClick={() => openZoom(0)}
              aria-label={`Agrandir la photo : ${title}`}
              className="absolute inset-0"
            >
              <Image
                src={images[0]}
                alt={title}
                fill
                sizes="(max-width: 1023px) 100vw, 45vw"
                className="object-cover"
                priority
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_DATA_URL}
              />
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
