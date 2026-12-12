import Image from "next/image"
import { IconStar } from "@/components/ui/Icons"
import { GOOGLE_REVIEWS_URL } from "@/constants/contact.constants"

// Frosted card linking to the company's Google reviews ("Excellent · Donnez votre avis").
// Opens in a new tab; a plain link, no third-party script is loaded.
export function HomeGoogleWidget() {
  return (
    <a
      href={GOOGLE_REVIEWS_URL}
      target="_blank"
      rel="noreferrer"
      className="keyboard-focus-ring border-paper/28 bg-paper/18 shadow-glass-faint hover:bg-paper/24 flex items-center gap-4 rounded-2xl border px-6 py-4 backdrop-blur-lg transition-colors duration-300"
    >
      <Image src="/assets/images/google.png" alt="Google" width={80} height={26} className="shrink-0" />
      <span aria-hidden="true" className="bg-paper/35 h-8 w-px shrink-0" />
      <span className="flex flex-col gap-1">
        <span aria-hidden="true" className="flex gap-0.5">
          {[0, 1, 2, 3, 4].map((star) => (
            <IconStar key={star} size={16} className="text-secondary" />
          ))}
        </span>
        <span className="text-label font-display text-paper">Excellent · Donnez votre avis</span>
        <span className="sr-only">(s&apos;ouvre dans un nouvel onglet)</span>
      </span>
    </a>
  )
}
