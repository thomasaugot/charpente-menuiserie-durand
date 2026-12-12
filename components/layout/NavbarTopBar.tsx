import { IconFacebook, IconInstagram, IconLocation } from "@/components/ui/Icons"
import { PhoneLink } from "@/components/ui/PhoneLink"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { SOCIAL_NETWORKS } from "@/constants/contact.constants"
import { NAV_TOP_BAR } from "@/constants/navigation.constants"
import { NEW_TAB_NOTE } from "@/constants/site.constants"

// The dark strip above the navbar, from md (hidden on phones): phone and place on the left,
// opening hours and the Facebook and Instagram pages on the right.
// Icon of each social network
const NETWORK_ICONS = { facebook: IconFacebook, instagram: IconInstagram }

export function NavbarTopBar() {
  return (
    <div className="bg-text text-paper hidden h-12 px-6 md:block lg:px-12">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between">
        <div className="flex items-center gap-8">
          <PhoneLink className="text-lead text-paper hover:text-primary-light gap-3" iconClassName="size-4 text-primary" />
          <p className="text-lead flex items-center gap-3">
            <IconLocation className="text-primary size-4 shrink-0" />
            {NAV_TOP_BAR.location}
          </p>
        </div>
        <div className="flex items-center gap-6">
          <p className="text-lead hidden lg:block">{NAV_TOP_BAR.hours}</p>
          <div className="flex items-center gap-3">
            <span className="text-lead">{NAV_TOP_BAR.follow}</span>
            {/* Both networks, as white icons with no box behind them (a filled orange square competed with the quote button below); orange on hover */}
            {SOCIAL_NETWORKS.map((network) => {
              const Icon = NETWORK_ICONS[network.key]
              return (
                <TransitionLink
                  key={network.key}
                  href={network.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${network.label} ${NEW_TAB_NOTE}`}
                  className="keyboard-focus-ring text-paper hover:text-primary-light flex size-8 items-center justify-center transition-colors duration-200"
                >
                  <Icon className="size-5 shrink-0" />
                </TransitionLink>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
