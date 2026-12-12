"use client"

import { useEffect } from "react"
import { logger } from "@/utils/logger"

// Reports an error caught by a Next error boundary (app/error.tsx, app/global-error.tsx)
// once per error, so a crash is never swallowed silently (13-MONITORING).
export function useLogError(error: Error) {
  useEffect(() => {
    logger.error(error)
  }, [error])
}
