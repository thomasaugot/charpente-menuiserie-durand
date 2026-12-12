"use client"

import type { ReactNode } from "react"
import { AppReadyProvider } from "@/contexts/AppReadyContext"
import { MotionPreferenceProvider } from "@/contexts/MotionPreferenceContext"
import { ScrollProvider } from "@/contexts/ScrollContext"
import { TransitionProvider } from "@/contexts/TransitionContext"
import { LiveRegion } from "@/components/ui/LiveRegion"
import { Toaster } from "@/components/ui/Toaster"
import { PageLoader } from "@/components/layout/PageLoader"
import { PageShell } from "@/components/layout/PageShell"

interface ProvidersProps {
  children: ReactNode
  // Mounted before the page content. A SIBLING of PageShell, never inside it.
  navbar: ReactNode
  // Mounted after the page content. A SIBLING of PageShell, never inside it.
  footer: ReactNode
}

// The whole client-side provider tree, mounted once by app/layout.tsx, in the canonical
// order of 04-CLIENT_SERVER (AppReady > Scroll > Transition > MotionPreference).
// Navbar and Footer are passed in as props (they are built by the Server Component layout)
// and rendered here as siblings of PageShell, inside the providers so they can use them.
export function Providers({ children, navbar, footer }: ProvidersProps) {
  return (
    <AppReadyProvider>
      <ScrollProvider>
        <TransitionProvider>
          <MotionPreferenceProvider>
            <PageLoader />
            {navbar}
            <PageShell>{children}</PageShell>
            {footer}
            <Toaster />
            <LiveRegion />
          </MotionPreferenceProvider>
        </TransitionProvider>
      </ScrollProvider>
    </AppReadyProvider>
  )
}
