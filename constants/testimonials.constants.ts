import type { Testimonial } from "@/types/testimonial"

// Customer reviews shown in the home page testimonials section ("avis" = reviews).
// They are real Google reviews of the business, copied word for word (spelling included,
// it is the customers' own text): do not rewrite them. Newest first.
// Dates: the month of the work when Google shows it ("Visité en…"), otherwise the month
// the review was posted.
export const avis: Testimonial[] = [
  {
    text: "Monsieur Durand est passé gratuitement et très rapidement suite à une demande de ma part pour des fuites d’eau de mes fenêtres, il a été très clair, précis et ses explications m’ont permis de réagir, je plussoie les autres avis en vous recommandant ce professionnel de confiance, et charmant. Merci !",
    author: "Mathilde A",
    date: "Juin 2026",
  },
  {
    text: "Cette entreprise est intervenue pour refaire notre plancher à l'étage et faire un sarking. Le travail a été propre, soigné et rapide. Nous recommandons cette entreprise.",
    author: "Marie Deshoux",
    date: "Mars 2025",
  },
  {
    text: "Très bon travail réalisé par l’équipe de l’entreprise Charpente et Menuiserie Durand. Mes travaux comprenaient la réalisation d’une trémie et la condamnation d’un escatrappe. Tout s’est parfaitement passé dans les délais et le coût imparti. Je recommande cette entreprise sans problème",
    author: "Antoine Martin",
    date: "Avril 2025",
  },
  {
    text: "Enfin un professionnel qui se souci de ses clients ! La société et plus particulièrement le gérant, M DURAND Melvyn a géré la pose de nos menuiseries et la charpente de notre construction de maison. Une charpente incroyable ! Un gérant à l'écoute, sérieux et qui connaît réellement son métier. A l'avenir, je ferais toujours appel à la société CHARPENTE MENUISERIE DURAND. Si voulez un travail bien exécuté, un réel et bon suivi, alors je vous la recommande à 1000%",
    author: "Lucie Billeret",
    date: "Juin 2023",
  },
  {
    text: "La SARL Charpente Menuiserie Durand est intervenue chez nous en février 2023 pour un renforcement de charpente. Le devis a été réalisé rapidement après une visite pour estimer les travaux. Le tarif proposé était compétitif. L'intervention s'est ensuite faite quelques jours après. M. Durand et ses employés sont sympathiques, souriants, rassurants et inspirent confiance. En une journée ils ont effectué un gros travail pour un résultat très propre et satisfaisant. Je suis pleinement satisfait.",
    author: "Arno Lesaint",
    date: "Février 2023",
  },
  {
    text: "J'ai réalisé la charpente et l'ossature bois de mon extension avec Melvyn et son équipe. Entreprise sérieuse et très professionnelle.",
    author: "Davy Philippe",
    date: "Janvier 2025",
  },
  {
    text: "Je suis pleinement satisfaite de la société CMD. La prestation rendue (changement d'une poutre et création d'un jambage de renfort) est très qualitative. Entreprise sérieuse, travail soigné et très professionnel.",
    author: "Sylvie Nouvellon",
    date: "Mars 2021",
  },
];

// Copy of the testimonials section (components/pages/home/HomeTestimonials.tsx)
export const TESTIMONIALS_COPY = {
  kicker: "Avis clients",
  title: "Ce que disent nos clients",
  // Shown after the number of reviews: "7 avis clients vérifiés"
  countSuffix: "avis clients vérifiés",
  // Accessible name of a carousel dot: "Afficher l'avis 3"
  dotLabel: "Afficher l'avis",
  // Arrow buttons of the review shown large
  previousLabel: "Avis précédent",
  nextLabel: "Avis suivant",
}

// Time between two automatic slides of the carousel (ms)
export const TESTIMONIALS_AUTOPLAY_MS = 4000

// Card linking to the Google reviews
export const GOOGLE_WIDGET = {
  logo: { src: "/assets/images/logos/google.png", alt: "Google", width: 80, height: 26 },
  label: "Excellent, donnez votre avis",
}


// Reviews shown in the home thread, by author: the four most recent, newest first
// (Juin 2026, Avril 2025, Mars 2025, Janvier 2025), so the section stays short.
// The Google link leads to all of them.
export const TESTIMONIALS_THREAD = ["Mathilde A", "Antoine Martin", "Marie Deshoux", "Davy Philippe"]
