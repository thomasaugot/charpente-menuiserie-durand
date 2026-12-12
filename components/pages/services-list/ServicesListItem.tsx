import Image from "next/image"
import { IconArrowRight } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import type { ServiceSummary } from "@/types/service"

interface ServicesListItemProps {
  service: ServiceSummary
  // Heading level of the service name: h2 on /services, h3 under a section h2 (local pages)
  headingLevel?: "h2" | "h3"
}

// One line of the /services index: a small square photo of the service, its name and the
// start of its description (two lines), and an arrow that slides on hover. The whole line is
// one link to the service page.
export function ServicesListItem({ service, headingLevel = "h2" }: ServicesListItemProps) {
  const Heading = headingLevel
  return (
    <TransitionLink
      href={`/services/${service.slug}`}
      className="keyboard-focus-ring hover:bg-surface-2 group flex items-center gap-5 p-3 transition-colors duration-200"
    >
      <div className="relative size-24 shrink-0 overflow-hidden max-md:size-16 lg:size-28">
        <Image
          src={service.cover}
          alt=""
          fill
          sizes="7rem"
          quality={70}
          placeholder="blur"
          blurDataURL={IMAGE_BLUR_DATA_URL}
          className="object-cover"
        />
      </div>
      <div className="min-w-0 flex-1">
        <Heading className="text-card-title text-text group-hover:text-primary-text transition-colors duration-200">
          {service.title}
        </Heading>
        <p className="text-body text-text-muted mt-1 line-clamp-2 max-md:hidden">{service.description}</p>
      </div>
      <IconArrowRight className="text-primary size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
    </TransitionLink>
  )
}
