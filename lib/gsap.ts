"use client"

// The only file allowed to import gsap. Registers the plugins once, for the whole app.
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger)
}

export { gsap, useGSAP, ScrollTrigger }
