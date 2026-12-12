import { IconFacebook, IconInstagram } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { SOCIAL_NETWORKS } from "@/constants/contact.constants"
import { NEW_TAB_NOTE } from "@/constants/site.constants"

interface SocialLinksProps {
  // Colour and hover of the icons, set by the place that shows them (menu, footer, contact)
  linkClassName: string
  // Size of the icons (a Tailwind size class)
  iconClassName?: string
  className?: string
}

// Icon of each network, in the order of SOCIAL_NETWORKS
const NETWORK_ICONS = { facebook: IconFacebook, instagram: IconInstagram }

// The Facebook and Instagram icon links, used by the mobile menu, the footer and the contact
// section. They open a new tab, which their accessible name says.
export function SocialLinks({ linkClassName, iconClassName = "size-5.5", className = "" }: SocialLinksProps) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {SOCIAL_NETWORKS.map((network) => {
        const Icon = NETWORK_ICONS[network.key]
        return (
          <TransitionLink
            key={network.key}
            href={network.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${network.label} ${NEW_TAB_NOTE}`}
            className={`keyboard-focus-ring p-3 transition-colors duration-200 ${linkClassName}`}
          >
            <Icon className={iconClassName} />
          </TransitionLink>
        )
      })}
    </div>
  )
}
