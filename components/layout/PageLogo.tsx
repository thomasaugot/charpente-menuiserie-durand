import Image from "next/image"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { BACK_HOME_ACTION, LOGO, LOGO_HOME_LABEL } from "@/constants/site.constants"

// The brand mark at the top-left on phones and tablets, on every page. From lg the desktop
// navbar pill carries its own logo, so this one is hidden there.
// It is ABSOLUTE (it scrolls away with the top of the page), never fixed: a fixed logo with
// no background printed itself over the text and photos while scrolling.
export function PageLogo() {
  return (
    <TransitionLink
      href={BACK_HOME_ACTION.href}
      aria-label={LOGO_HOME_LABEL}
      className="keyboard-focus-ring absolute top-0 left-0 z-40 block px-5 py-3 lg:hidden"
    >
      <Image src={LOGO.src} alt="" width={LOGO.width} height={LOGO.height} className="h-auto w-24 md:w-30" preload />
    </TransitionLink>
  )
}
