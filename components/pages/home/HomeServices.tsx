import Image from "next/image"
import { ButtonLink } from "@/components/ui/ButtonLink"
import { IconArrowRight } from "@/components/ui/Icons"
import { PhoneLink } from "@/components/ui/PhoneLink"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { HOME_SERVICES, HOME_SERVICES_COPY } from "@/constants/home-services.constants"
import { QUOTE_ACTION } from "@/constants/site.constants"

// "Découvrez nos services": brick-wall section, like every greyish block (was dark charcoal: too heavy in the middle of a light page, Thomas Dec 2026), left-aligned header (title in Gotham, lead; no kicker), a grid of the services (photo with
// square corners, title and sentence under it; each opens its service page), then a white card inviting to ask for a quote or call.
// Grid: the first service as a wide feature, then the other eight in 1 / 2 / 4 columns.
export function HomeServices() {
  return (
    <section id="about" aria-labelledby="services-title" className="brick-bg relative overflow-hidden px-6 py-20 lg:px-12">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div data-anim="scroll-reveal" className="invisible mb-16 max-w-3xl">
          <h2 id="services-title" className="text-title font-sans [word-spacing:-0.12em] text-text mb-6">
            {HOME_SERVICES_COPY.title}
          </h2>
          <p className="text-intro text-text-muted">{HOME_SERVICES_COPY.lead}</p>
        </div>

        {/* Rhythm instead of nine equal cards: the first service (traditional framing, the core
            trade) is one wide feature, photo left and text right; the other eight follow in
            four columns from lg (two on a tablet, one on a phone). Text always sits BELOW or
            BESIDE the photo, never over it. Square corners. */}
        <ul className="grid gap-x-8 gap-y-14 max-md:gap-y-3 md:grid-cols-2 lg:grid-cols-12">
          {HOME_SERVICES.map((service, index) => {
            const isFeature = index === 0
            return (
              <li
                key={service.id}
                data-anim="scroll-reveal"
                className={`invisible ${isFeature ? "md:col-span-2 lg:col-span-12" : "lg:col-span-3"}`}
              >
                <TransitionLink
                  href={service.endPoint}
                  className={`keyboard-focus-ring group block ${isFeature ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-12" : "max-md:bg-paper max-md:flex max-md:items-center max-md:gap-4 max-md:p-3"}`}
                >
                  <div className={`relative overflow-hidden ${isFeature ? "aspect-[16/9] lg:col-span-7" : "aspect-[4/3] max-md:aspect-square max-md:w-20 max-md:shrink-0"}`}>
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes={isFeature ? "(min-width: 64rem) 58vw, 100vw" : "(min-width: 64rem) 25vw, (min-width: 48rem) 50vw, 100vw"}
                      quality={75}
                      placeholder="blur"
                      blurDataURL={IMAGE_BLUR_DATA_URL}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className={isFeature ? "lg:col-span-5" : "max-md:min-w-0 max-md:flex-1"}>
                    <h3
                      className={`${isFeature ? "text-heading" : "text-card-title"} text-text group-hover:text-primary-text mt-5 mb-2 transition-colors duration-200 ${isFeature ? "lg:mt-0 lg:mb-4" : "max-md:my-0"}`}
                    >
                      {service.title}
                    </h3>
                    <p className={`${isFeature ? "text-lead" : "text-body max-md:hidden"} text-text-muted mb-4`}>{service.description}</p>
                    <span className={`text-button font-display text-primary-text inline-flex items-center gap-2 transition-[gap] duration-200 group-hover:gap-3 ${isFeature ? "" : "max-md:hidden"}`}>
                      {HOME_SERVICES_COPY.cardAction}
                      <IconArrowRight className="size-4 shrink-0" />
                    </span>
                  </div>
                  {/* Phones: the compact row ends on an arrow instead of the "Découvrir" link */}
                  {!isFeature && <IconArrowRight className="text-primary size-5 shrink-0 md:hidden" />}
                </TransitionLink>
              </li>
            )
          })}
        </ul>

        <div
          data-anim="scroll-reveal"
          className="bg-paper invisible mt-20 p-8 shadow-md md:p-12"
        >
          <h3 className="text-heading-sm text-text mb-4">{HOME_SERVICES_COPY.ctaTitle}</h3>
          <p className="text-body text-text-muted mb-6 max-w-2xl">{HOME_SERVICES_COPY.ctaText}</p>
          <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:gap-8">
            <ButtonLink href={QUOTE_ACTION.href} className="group font-display">
              {QUOTE_ACTION.label}
              <IconArrowRight className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </ButtonLink>
            <PhoneLink className="text-button text-text hover:text-primary-text gap-3 py-2" iconClassName="size-4 text-primary" />
          </div>
        </div>
      </div>
    </section>
  )
}
