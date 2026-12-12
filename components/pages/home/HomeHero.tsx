import Image from "next/image"
import { ButtonLink } from "@/components/ui/ButtonLink"
import { IconArrowRight } from "@/components/ui/Icons"
import { PhoneLink } from "@/components/ui/PhoneLink"
import {
  HERO_CALL_LABEL,
  HERO_FIRM_LINE,
  HERO_INTRO,
  HERO_PHOTO,
  HERO_SERVICES_ACTION,
  HERO_TITLE,
  HERO_TITLE_ACCENT,
  HERO_TITLE_LINE_1_REST,
  HERO_TITLE_LINE_2,
} from "@/constants/home-hero.constants"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"

// First screen of the home page: the truss photo fills the screen in daylight, with a white
// glow centred on the text block only, so the dark text reads while the edges and the right
// side of the photo stay clear. Render only: texts, hrefs and the photo come from
// constants/home-hero.constants.ts.
//
// Layout:
// - Phones and tablets: an oval white glow centred on the text, lighter towards the edges.
// - From lg: an oval white glow sits behind the text on the left and fades out on the right.
// - No straight bottom edge: the photo fades out along a slope, lower on the left.
// - The text carries a soft white halo (text-shadow-hero-light) so it stays sharp over busy rafters.
// - The block is left aligned, vertically centred in the space under the fixed navbar
//   (pt-below-navbar): firm line, a title on two fixed lines (Gotham Nights, first word in
//   orange): "Charpente, menuiserie" / "et ossature bois",
//   the intro, then the two actions side by side.
//
// Entrance (run by HomeClient, after the loader): the photo settles from a slight zoom
// (settle-zoom), the four text blocks lift in one after the other (stagger-item).
export function HomeHero() {
  return (
    <section id="home" aria-labelledby="home-title" className="relative flex min-h-svh w-full items-center px-6 max-lg:items-end lg:px-12">
      {/* The photo, full screen, and running further down on the left: its bottom fades out to
          white along a slope, so the fade ends around the hero's bottom on the right and up to
          16rem (6rem on phones) lower on the left, behind the framed team photo of
          "Qui sommes-nous ?". The fade is a mask (tilted 8deg from vertical from lg).
          The white glow lives INSIDE this clipped layer so it covers the bleed too (no seam). */}
      <div
        data-anim="settle-zoom"
        className="invisible absolute inset-x-0 top-0 h-[calc(100%+6rem)] overflow-hidden [mask-image:linear-gradient(to_bottom,black_calc(100%-9rem),transparent)] lg:h-[calc(100%+16rem)] lg:[mask-image:linear-gradient(172deg,black_64%,transparent_82%)]"
      >
        <Image
          src={HERO_PHOTO.src}
          alt={HERO_PHOTO.alt}
          fill
          preload
          quality={HERO_PHOTO.quality}
          sizes={HERO_PHOTO.sizes}
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA_URL}
          className="object-cover object-center"
        />
        {/* Below lg only: the text sits at the bottom of the screen on a white fade rising from
            the bottom, so the top of the photo (the frame) stays clear and readable */}
        <div aria-hidden="true" className="bg-linear-to-t from-paper via-paper/90 via-55% to-paper/0 to-80% pointer-events-none absolute inset-0 lg:hidden" />
        <div
          aria-hidden="true"
          className="bg-radial-[ellipse_80%_75%_at_25%_42%] from-paper/85 via-paper/65 via-55% to-transparent pointer-events-none absolute inset-0 hidden lg:block"
        />
      </div>
      <div className="pt-below-navbar relative z-10 mx-auto w-full max-w-7xl pb-16">
        <div className="flex max-w-5xl flex-col items-start">
          <p data-anim="stagger-item" className="text-hero-subtitle text-text text-shadow-hero-light invisible">
            {HERO_FIRM_LINE}
          </p>

          <h1
            id="home-title"
            data-anim="stagger-item"
            aria-label={HERO_TITLE}
            className="text-hero-title text-text text-shadow-hero-light invisible mt-3 font-sans [word-spacing:-0.12em]"
          >
            <span aria-hidden="true" className="block md:whitespace-nowrap">
              <span className="text-primary">{HERO_TITLE_ACCENT}</span> {HERO_TITLE_LINE_1_REST}
            </span>
            <span aria-hidden="true" className="block md:whitespace-nowrap">
              {HERO_TITLE_LINE_2}
            </span>
          </h1>

          <p data-anim="stagger-item" className="text-hero-lead text-text text-shadow-hero-light invisible mt-6 max-w-[40ch]">
            {HERO_INTRO}
          </p>

          <div
            data-anim="stagger-item"
            className="invisible mt-10 flex w-full flex-col items-stretch gap-4 md:w-auto md:flex-row md:items-center"
          >
            <ButtonLink href={HERO_SERVICES_ACTION.href} size="lg" className="group shadow-lg">
              {HERO_SERVICES_ACTION.label}
              <IconArrowRight className="size-4.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </ButtonLink>

            <PhoneLink
              prefix={HERO_CALL_LABEL}
              className="text-button border-field-border border-2 bg-paper text-text hover:bg-surface-2 justify-center gap-3 px-10 py-4 shadow-lg transition-colors"
              iconClassName="size-4 text-primary"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
