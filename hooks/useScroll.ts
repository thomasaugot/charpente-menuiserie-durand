"use client"

import { useContext } from "react"
import { ScrollContext } from "@/contexts/ScrollContext"

// { scrollToTop, scrollToY, scrollToElement, freezeScroll, lockScroll, unlockScroll } — the only sanctioned way to scroll the page.
export function useScroll() {
  const ctx = useContext(ScrollContext)
  if (!ctx) throw new Error("useScroll must be used inside <ScrollProvider>")
  return ctx
}
