"use client"

import { useEffect } from "react"
import "@/globals.css"
import { ErrorScreen } from "@/components/layout/ErrorScreen"
import { logger } from "@/utils/logger"

// Last-resort boundary: only fires when the ROOT LAYOUT itself throws. It replaces the
// layout, so it must render its own <html> and <body>.
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    logger.error(error)
  }, [error])

  return (
    <html lang="fr">
      <body>
        {/* The layout is broken: a full reload is the only reliable retry */}
        <ErrorScreen onRetry={() => window.location.reload()} />
      </body>
    </html>
  )
}
