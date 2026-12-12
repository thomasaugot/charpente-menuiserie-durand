import { IconPhone } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { PHONE_DISPLAY, PHONE_RAW } from "@/constants/contact.constants"

interface PhoneLinkProps {
  // Words before the number ("Appeler le"), when the place needs them
  prefix?: string
  // Text style, colour, hover, gap and padding of the link, set by the place that shows it
  className?: string
  // Size and colour of the phone icon (Tailwind classes: size-3.5, text-primary...)
  iconClassName?: string
}

// The firm's phone number as a tap-to-call link with its icon, used by the hero, the mobile
// menu, the footer, the contact section and the service pages. tel: links stay native
// (TransitionLink leaves them to the browser).
export function PhoneLink({ prefix, className = "", iconClassName = "size-3.5 text-primary" }: PhoneLinkProps) {
  return (
    <TransitionLink
      href={`tel:${PHONE_RAW}`}
      className={`keyboard-focus-ring font-display inline-flex items-center transition-colors duration-200 ${className}`}
    >
      <IconPhone className={`shrink-0 ${iconClassName}`} />
      {prefix ? `${prefix} ${PHONE_DISPLAY}` : PHONE_DISPLAY}
    </TransitionLink>
  )
}
