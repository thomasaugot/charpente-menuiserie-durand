import Image from "next/image"
import { TransitionLink } from "@/components/ui/TransitionLink"

// Logo pinned at the top-left on phones and tablets (hidden from the lg breakpoint, where the
// desktop navbar carries its own). Shown on every page, as it always was in the layout.
export function MobileLogo() {
  return (
    <div className="relative">
      <TransitionLink href="/" className="keyboard-focus-ring">
        <Image
          src="/assets/images/logo.png"
          alt="Logo Charpente Menuiserie Durand - Charpentier Missillac"
          width={180}
          height={52}
          className="fixed z-40 block h-auto w-45 px-5 py-3 lg:hidden"
          priority
        />
      </TransitionLink>
    </div>
  )
}
