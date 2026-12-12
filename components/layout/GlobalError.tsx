"use client"

import { ErrorScreen } from "@/components/layout/ErrorScreen"
import { useLogError } from "@/hooks/useLogError"
import { reloadPage } from "@/utils/reload-page"

interface GlobalErrorProps {
  error: Error & { digest?: string }
}

// Last-resort boundary (rendered by app/global-error.tsx): only fires when the ROOT LAYOUT
// itself throws. It replaces the layout, so it renders its own <html> and <body>.
export function GlobalError({ error }: GlobalErrorProps) {
  useLogError(error)

  return (
    <html lang="fr">
      <body>
        {/* This page replaces the whole layout, so the layout's <main> (PageShell) is gone: the
            one <main> of this page is declared here. (RouteError needs none: it renders inside
            PageShell's <main>.) */}
        <main id="main-content">
          {/* The layout is broken: a full reload is the only reliable retry */}
          <ErrorScreen onRetry={reloadPage} />
        </main>
      </body>
    </html>
  )
}
