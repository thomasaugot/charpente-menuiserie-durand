"use client"

import Image from "next/image"
import { ButtonLink } from "@/components/ui/ButtonLink"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { BACK_HOME_ACTION, FIRM_NAME, LOGO, QUOTE_ACTION } from "@/constants/site.constants"
import { NOT_FOUND } from "@/constants/ui.constants"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { initScrollRevealColumns } from "@/utils/animations/scroll-reveal"

// Client side of the 404 page (PageClient pattern): shown for unknown URLs and whenever a page calls notFound() (unknown service slug).
// Logo, big "404", message, two ways out (home, or the quote request with its one site-wide label).
export function NotFoundClient() {
  // The page's animations: only the footer columns, revealed on scroll (the page itself has
  // no entrance of its own)
  useGSAPAnimations(() => ({ timeout: [initScrollRevealColumns] }))

  return (
    <div className="bg-bg flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <TransitionLink href={BACK_HOME_ACTION.href} className="keyboard-focus-ring mb-10">
        <Image src={LOGO.src} alt={FIRM_NAME} width={LOGO.width} height={LOGO.height} className="h-auto w-40" />
      </TransitionLink>

      {/* The code is decoration: the h1 below says the same thing in words */}
      <p aria-hidden="true" className="text-display font-display text-primary">
        {NOT_FOUND.code}
      </p>

      <h1 className="text-heading font-display text-text mt-4 text-center">{NOT_FOUND.title}</h1>

      <p className="text-lead font-display text-text-muted mt-4 max-w-md text-center">{NOT_FOUND.text}</p>

      <div className="mt-10 flex flex-col gap-3 md:flex-row">
        <ButtonLink href={BACK_HOME_ACTION.href} className="font-display">
          {BACK_HOME_ACTION.label}
        </ButtonLink>
        <ButtonLink href={QUOTE_ACTION.href} variant="outlined" className="font-display">
          {QUOTE_ACTION.label}
        </ButtonLink>
      </div>
    </div>
  )
}
