"use client"

// Next requires error.tsx to be a Client Component; the boundary itself (logging + screen)
// lives in components/layout/RouteError.tsx so app/ holds no hooks.
export { RouteError as default } from "@/components/layout/RouteError"
