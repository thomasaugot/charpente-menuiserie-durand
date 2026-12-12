import { ButtonLink } from "@/components/ui/ButtonLink"
import { IconArrowRight } from "@/components/ui/Icons"
import { HOME_ABOUT_COPY, HOME_ABOUT_PHOTOS } from "@/constants/home-about.constants"
import { HomeAboutMosaicPhoto } from "@/components/pages/home/HomeAboutMosaicPhoto"

// "Qui sommes-nous ?": the team photo and the text beside it. No background of its own: the
// hero photo runs down behind its left side (roof-pitch slope, see HomeHero), and the team photo
// sits on top of that bleed.
//
// Layout:
// - From lg, two columns. Left: the team photo. Right: kicker, title, three paragraphs, one
//   button. The team photo (4:3 crop on the four carpenters, max 36rem so the small source stays sharp),
//   square corners, flush and without shadow like every photo of the site (Thomas, Dec 2026).
// - Below lg: the text first, then the photo.
//
// Entrance (run by HomeClient): the text slides in from the left, the photo rises in.
export function HomeAbout() {
  return (
    <section aria-labelledby="about-title" className="relative px-6 pt-8 pb-24 max-md:pb-16 lg:px-12">

      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-24">
        <div data-anim="scroll-reveal" className="invisible order-last lg:order-first">
          {/* No mat, no shadow: plain like every other photo of the site */}
          <div className="mx-auto max-w-[36rem]">
            <HomeAboutMosaicPhoto
              photo={HOME_ABOUT_PHOTOS.team}
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="aspect-[4/3]"
              imageClassName="object-[60%_center]"
            />
          </div>
        </div>

        <div data-anim="scroll-reveal-left" className="invisible">
          <p className="text-hero-subtitle text-primary-text mb-3">{HOME_ABOUT_COPY.kicker}</p>
          <h2 id="about-title" className="text-title font-sans [word-spacing:-0.12em] text-text mb-8">
            {HOME_ABOUT_COPY.title}
          </h2>
          {HOME_ABOUT_COPY.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-lead text-text mb-5 max-w-[60ch]">
              {paragraph}
            </p>
          ))}
          <ButtonLink href={HOME_ABOUT_COPY.servicesAction.href} className="group font-display mt-6">
            {HOME_ABOUT_COPY.servicesAction.label}
            <IconArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
