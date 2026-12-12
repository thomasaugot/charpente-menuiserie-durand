import type { Metadata } from "next"
import Image from "next/image"
import { TransitionLink } from "@/components/ui/TransitionLink"

export const metadata: Metadata = {
  title: "Page introuvable | Charpente Menuiserie Durand",
}

// 404 page: shown for unknown URLs and whenever a page calls notFound() (unknown service slug).
// Same copy and look as before: logo, big "404", message, two ways out.
export default function NotFound() {
  return (
    <div className="bg-bg flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <TransitionLink href="/" className="keyboard-focus-ring mb-10">
        <Image
          src="/assets/images/logo.png"
          alt="Charpente Menuiserie Durand"
          width={180}
          height={52}
          className="h-auto w-40"
        />
      </TransitionLink>

      <p
        aria-hidden="true"
        className="text-display font-display text-primary [font-size:clamp(7.5rem,16vw,10rem)] leading-none"
      >
        404
      </p>

      <h1 className="text-heading font-display text-text mt-4 text-center">Page introuvable</h1>

      <p className="text-lead font-display text-text-muted mt-4 max-w-md text-center">
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>

      <div className="mt-10 flex flex-col gap-3 md:flex-row">
        <TransitionLink
          href="/"
          className="keyboard-focus-ring text-button font-display bg-primary text-on-primary hover:bg-primary-hover rounded-full px-8 py-3 text-center transition-colors duration-200"
        >
          Retour à l&apos;accueil
        </TransitionLink>
        <TransitionLink
          href="/#contact"
          className="keyboard-focus-ring text-button font-display border-primary text-primary hover:bg-primary/10 rounded-full border px-8 py-3 text-center transition-colors duration-200"
        >
          Nous contacter
        </TransitionLink>
      </div>
    </div>
  )
}
