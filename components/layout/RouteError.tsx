"use client"

import { ErrorScreen } from "@/components/layout/ErrorScreen"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useLogError } from "@/hooks/useLogError"
import { initScrollRevealColumns } from "@/utils/animations/scroll-reveal"

interface RouteErrorProps {
  error: Error & { digest?: string }
  // Next's reset(): re-renders the page that threw
  reset: () => void
}

// Boundary for any page that throws while rendering (rendered by app/error.tsx).
export function RouteError({ error, reset }: RouteErrorProps) {
  useLogError(error)
  // The error replaces the page: it runs the page's only animation, the footer columns
  useGSAPAnimations(() => ({ timeout: [initScrollRevealColumns] }))

  return <ErrorScreen onRetry={reset} />
}
