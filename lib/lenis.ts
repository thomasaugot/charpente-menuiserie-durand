"use client"

// The only file allowed to import lenis (04-CLIENT_SERVER, "Library imports"). A plain barrel:
// the single Lenis instance is created, driven by GSAP's ticker and destroyed by
// contexts/ScrollContext.tsx, which holds it in a useRef (05-ANIMATIONS, "Lenis").
import Lenis from "lenis"

export { Lenis }
