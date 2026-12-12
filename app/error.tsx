"use client"

import { useEffect } from "react"
import { ErrorScreen } from "@/components/layout/ErrorScreen"
import { logger } from "@/utils/logger"

// Boundary for any page that throws while rendering. `reset` re-renders the page.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    logger.error(error)
  }, [error])

  return <ErrorScreen onRetry={reset} />
}
