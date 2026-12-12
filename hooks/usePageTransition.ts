"use client"

import { useContext } from "react"
import { TransitionContext } from "@/contexts/TransitionContext"

// { isTransitioning, navigateTo, pageRef, registerRef, resetTransition, isPopRef, getSavedScroll }
export function usePageTransition() {
  const ctx = useContext(TransitionContext)
  if (!ctx) throw new Error("usePageTransition must be used inside <TransitionProvider>")
  return ctx
}
