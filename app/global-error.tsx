"use client"

// Next requires global-error.tsx to be a Client Component; the boundary itself (logging +
// screen, with its own <html>/<body>) lives in components/layout/GlobalError.tsx so app/
// holds no hooks.
export { GlobalError as default } from "@/components/layout/GlobalError"
