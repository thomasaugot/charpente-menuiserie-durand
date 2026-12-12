"use client"

import { IconArrowLeft } from "@/components/ui/Icons"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { initFadeUpReveal } from "@/utils/animations/fade-up-reveal"
import type { LegalDocumentContent } from "@/types/legal"

// Layout shared by the two legal pages (terms of use, privacy policy):
// back link, a frosted card with kicker, h1, intro, titled sections, closing note, contact button.
export function LegalDocument({ content }: { content: LegalDocumentContent }) {
  const { preference } = useMotionPreference()
  const rootRef = useGSAPAnimations<HTMLDivElement>(
    () => ({ critical: [(root) => initFadeUpReveal(root, preference === "reduced")] }),
    [preference],
  )

  return (
    <div
      ref={rootRef}
      className="brick-bg min-h-screen px-5 pt-28 pb-24 md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-5xl">
        <TransitionLink
          href="/"
          className="keyboard-focus-ring text-body font-display text-text/75 hover:text-primary mb-8 inline-flex items-center gap-2 tracking-widest uppercase transition-colors duration-200"
        >
          <IconArrowLeft size={12} />
          Retour a l&apos;accueil
        </TransitionLink>

        <section
          data-anim="fade-up"
          aria-labelledby="legal-title"
          className="invisible border-text/10 bg-paper/88 rounded-3xl border p-6 shadow-xl backdrop-blur-sm md:p-10 lg:p-12"
        >
          <p className="text-label font-display text-primary/90 mb-4">Informations legales</p>
          <h1 id="legal-title" className="text-title text-text mb-6 tracking-wide">
            {content.title}
          </h1>

          <p className="text-lead font-display text-text/90 mb-8">{content.intro}</p>

          <div className="space-y-8">
            {content.sections.map((section) => (
              <div
                key={section.title}
                className="border-text/10 border-t pt-6 first:border-t-0 first:pt-0"
              >
                <h2 className="text-heading text-text mb-3 tracking-wide">{section.title}</h2>
                <p className="text-lead font-display text-text/85">{section.content}</p>
              </div>
            ))}
          </div>

          <p className="text-lead font-display text-text/85 border-text/10 mt-8 border-t pt-6">
            {content.closing}
          </p>

          <div className="mt-10 flex justify-start">
            <TransitionLink
              href="/#contact"
              className="keyboard-focus-ring text-button font-display bg-primary text-on-primary hover:bg-primary-hover inline-flex items-center justify-center rounded-full px-8 py-3 shadow-lg transition-all duration-200 active:scale-95"
            >
              Nous contacter
            </TransitionLink>
          </div>
        </section>
      </div>
    </div>
  )
}
