// Copy of the shared UI primitives (lightbox, toasts, loader, error screens)

export const LIGHTBOX_LABELS = {
  // Name of the lightbox dialog for screen readers
  dialog: "Galerie photo",
  close: "Fermer",
  previous: "Photo précédente",
  next: "Photo suivante",
}

export const TOAST_LABELS = { close: "Fermer la notification" }

export const LOADER_LABELS = {
  status: "Chargement",
  // Announced to screen readers when the loader has left
  ready: "Page chargée",
}

// app/error.tsx and app/global-error.tsx
export const ERROR_SCREEN = {
  title: "Une erreur est survenue",
  text: "Un problème inattendu est survenu. Vous pouvez réessayer ou nous appeler directement.",
  retry: "Réessayer",
  reload: "Recharger la page",
}

// app/not-found.tsx
export const NOT_FOUND = {
  metaTitle: "Page introuvable | Charpente Menuiserie Durand",
  code: "404",
  title: "Page introuvable",
  text: "La page que vous cherchez n'existe pas ou a été déplacée.",
}
