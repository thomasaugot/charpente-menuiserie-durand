"use client"

import Image from "next/image"
import { IconArrowLeft } from "@/components/ui/Icons"
import { PhoneLink } from "@/components/ui/PhoneLink"
import { Button } from "@/components/ui/Button"
import { ButtonLink } from "@/components/ui/ButtonLink"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { REASSURANCE } from "@/constants/contact.constants"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { SERVICE_PAGE_COPY } from "@/constants/service-page.constants"
import { QUOTE_ACTION } from "@/constants/site.constants"
import { ALL_SERVICES_LINK } from "@/constants/navigation.constants"
import { heroMosaic } from "@/utils/service-photos"

interface ServiceHeroProps {
  title: string
  description: string
  images: string[]
  // Opens the lightbox on the photo at this index
  openZoom: (index: number) => void
}

// Top of a service page, layered like /contact and /realisations: a brick-wall band holds the
// back link, the kicker and the h1 (the ONE h1 of the page); a white panel rides up over the
// band's lower edge (negative margin, deep shadow) with the description, quote button, phone
// and reassurance on the left and the service photos on the right, flush with the panel edge
// (a 5-tile mosaic from 5 photos, a 3-tile one from 3, else one large photo; the photos include
// the jobs' photos, see utils/service-photos.ts). Same left edge, square corners.
export function ServiceHero({ title, description, images, openZoom }: ServiceHeroProps) {
  // 5-tile or 3-tile mosaic depending on how many photos there are, null = one large photo
  const mosaic = heroMosaic(images)
  return (
    <section aria-labelledby="service-title" className="bg-bg w-full">
      {/* Brick band: back link + title */}
      <div className="brick-bg pt-below-navbar px-6 pb-32 lg:px-12 lg:pb-40">
        <div data-anim="slide-in-left" className="invisible mx-auto max-w-7xl">
          <TransitionLink
            href={ALL_SERVICES_LINK.href}
            className="keyboard-focus-ring text-body font-display text-text-muted hover:text-primary-text mb-10 inline-flex items-center gap-2 transition-colors duration-200"
          >
            <IconArrowLeft className="size-4 shrink-0" />
            {ALL_SERVICES_LINK.label}
          </TransitionLink>
          <p className="text-hero-subtitle text-primary-text">{SERVICE_PAGE_COPY.kicker}</p>
          <h1 id="service-title" className="text-hero-title text-text mt-3 font-sans [word-spacing:-0.12em]">
            {title}
          </h1>
        </div>
      </div>

      {/* White panel overlapping the band */}
      <div className="relative -mt-20 px-6 pb-20 lg:-mt-28 lg:px-12">
      <div className="bg-paper shadow-raised mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-[2fr_3fr]">
        {/* Left: description + calls to action */}
        <div data-anim="slide-in-left" className="invisible flex flex-col justify-center gap-6 p-8 md:p-12">
          <p className="text-lead text-text">{description}</p>
          <div className="flex flex-col items-start gap-4 pt-2">
            <ButtonLink href={QUOTE_ACTION.href} size="lg" className="font-display shadow-lg">
              {QUOTE_ACTION.label}
            </ButtonLink>
            <PhoneLink className="text-lead text-text hover:text-primary-text gap-3 py-1" iconClassName="size-4 text-primary" />
            {/* Reassurance next to the quote button and the phone number (approved by the
                owner: free quote, ten-year insurance). Plain words, no badge, no separator. */}
            <p className="text-body text-text-muted flex flex-wrap gap-x-5 gap-y-1">
              <span>{REASSURANCE.quote}</span>
              <span>{REASSURANCE.insurance}</span>
            </p>
          </div>
        </div>

        {/* Right: photos */}
        {mosaic ? (
          <div
            data-anim="slide-in-right"
            className={`invisible grid h-95 gap-1 lg:h-full lg:min-h-125 ${mosaic.grid}`}
          >
            {mosaic.tiles.map((tile) => (
              <Button
                key={tile.index}
                variant="bare"
                size="none"
                onClick={() => openZoom(tile.index)}
                aria-label={`${SERVICE_PAGE_COPY.zoomLabel} ${tile.index + 1} : ${title}`}
                className={`${tile.className} relative overflow-hidden`}
              >
                <Image
                  src={images[tile.index]}
                  alt={title}
                  fill
                  sizes={tile.sizes}
                  className="object-cover"
                  preload={tile.preload}
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR_DATA_URL}
                />
              </Button>
            ))}
          </div>
        ) : (
          <div
            data-anim="slide-in-right"
            className="invisible relative aspect-20/13 w-full overflow-hidden lg:aspect-auto lg:h-full lg:min-h-100"
          >
            <Button
              variant="bare"
              size="none"
              onClick={() => openZoom(0)}
              aria-label={`${SERVICE_PAGE_COPY.zoomLabel} : ${title}`}
              className="absolute inset-0"
            >
              <Image
                src={images[0]}
                alt={title}
                fill
                sizes="(max-width: 63.99rem) 100vw, 45vw"
                className="object-cover"
                preload
                placeholder="blur"
                blurDataURL={IMAGE_BLUR_DATA_URL}
              />
            </Button>
          </div>
        )}
      </div>
      </div>
    </section>
  )
}
