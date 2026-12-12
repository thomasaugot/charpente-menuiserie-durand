"use client"

import { useContext } from "react"
import { MotionPreferenceContext } from "@/contexts/MotionPreferenceContext"

// { preference: "reduced" | "full", setPreference } — pass `preference === "reduced"` to animations.
export function useMotionPreference() {
  const ctx = useContext(MotionPreferenceContext)
  if (!ctx) throw new Error("useMotionPreference must be used inside <MotionPreferenceProvider>")
  return ctx
}
