"use client"

import { Button } from "@/components/ui/Button"

interface ErrorScreenProps {
  // Called by the "Réessayer" button (Next's reset(), or a page reload)
  onRetry: () => void
}

// Full-page "something went wrong" screen, shared by app/error.tsx and app/global-error.tsx.
// It must work WITHOUT the providers (global-error replaces the whole root layout), so it
// uses no context, no transition link and no animation.
export function ErrorScreen({ onRetry }: ErrorScreenProps) {
  return (
    <div className="bg-bg flex min-h-screen flex-col items-center justify-center px-6 py-20">
      <h1 className="text-heading font-display text-text text-center">Une erreur est survenue</h1>
      <p className="text-lead font-display text-text-muted mt-4 max-w-md text-center">
        Un problème inattendu est survenu. Vous pouvez réessayer ou nous appeler directement.
      </p>
      <div className="mt-10 flex flex-col gap-3 md:flex-row">
        <Button onClick={onRetry} className="font-display">
          Réessayer
        </Button>
        {/* A full reload, not a client-side link: this screen must not depend on the app being healthy */}
        <Button variant="outlined" onClick={() => window.location.reload()} className="font-display">
          Recharger la page
        </Button>
      </div>
    </div>
  )
}
