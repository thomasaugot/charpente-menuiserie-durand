import { ButtonLink } from "@/components/ui/ButtonLink"
import { IconArrowRight, IconLocation } from "@/components/ui/Icons"
import { PhoneLink } from "@/components/ui/PhoneLink"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { AREA_COPY } from "@/constants/area-pages.constants"
import { ADDRESS } from "@/constants/contact.constants"
import { QUOTE_ACTION } from "@/constants/site.constants"
import { areaPath } from "@/utils/area-page"
import type { AreaPage } from "@/types/area"

interface AreaAsideProps {
  otherAreas: AreaPage[]
}

// Grey side column of a local page: the company (address, phone, quote), then links to the
// other local pages (internal links between sectors).
export function AreaAside({ otherAreas }: AreaAsideProps) {
  return (
    <aside aria-labelledby="area-aside-title" className="bg-surface-2 flex flex-col gap-6 p-8 md:p-12 lg:col-span-4">
      <h2 id="area-aside-title" className="text-card-title text-text">
        {AREA_COPY.asideTitle}
      </h2>
      <p className="text-body text-text-muted">{AREA_COPY.asideLead}</p>
      <p className="text-body text-text flex items-start gap-3">
        <IconLocation className="text-primary mt-1 size-4 shrink-0" />
        {ADDRESS.full}
      </p>
      <PhoneLink className="text-body text-text hover:text-primary-text gap-3" iconClassName="size-4 text-primary" />
      <ButtonLink href={QUOTE_ACTION.href} className="font-display self-start shadow-lg">
        {QUOTE_ACTION.label}
      </ButtonLink>

      <nav aria-labelledby="area-other-title" className="mt-6">
        <p id="area-other-title" className="text-card-title text-text">
          {AREA_COPY.otherAreasTitle}
        </p>
        <ul className="mt-3 flex flex-col gap-2">
          {otherAreas.map((other) => (
            <li key={other.slug}>
              <TransitionLink
                href={areaPath(other.slug)}
                className="keyboard-focus-ring text-body text-text hover:text-primary-text group inline-flex items-center gap-2 transition-colors duration-200"
              >
                {other.heading}
                <IconArrowRight className="text-primary size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </TransitionLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
