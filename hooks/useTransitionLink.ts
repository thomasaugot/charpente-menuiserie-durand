"use client"

import { useRef, type MouseEvent, type PointerEvent } from "react"
import { usePathname, useRouter } from "next/navigation"
import { usePageTransition } from "@/hooks/usePageTransition"
import { useScroll } from "@/hooks/useScroll"
import { EXTERNAL_LINK_PATTERN } from "@/constants/navigation.constants"
import { getHash, normalizePath } from "@/utils/path"

interface TransitionLinkOptions {
  href: string
  target?: string
  download?: unknown
  // The consumer's own onClick (closing a menu...), run at the right moment of the order below
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

// Click behaviour of TransitionLink (the component only renders the <Link>).
// The order is non-negotiable (06-TRANSITIONS.md).
export function useTransitionLink({ href, target, download, onClick }: TransitionLinkOptions) {
  const pathname = usePathname()
  const router = useRouter()
  const { navigateTo } = usePageTransition()
  const { scrollToTop, scrollToElement } = useScroll()

  // Prefetch on intent (14-PERFORMANCE, Fast navigation 4): ONCE per link. The flag is reset by
  // onInvalidate, when Next drops the prefetched data and a new prefetch becomes useful.
  const hasPrefetched = useRef(false)
  const prefetchOnIntent = () => {
    // Never for external URLs, "#anchor" links, downloads, other targets, or the page on screen
    if (EXTERNAL_LINK_PATTERN.test(href) || href.startsWith("#")) return
    if (download || (target && target !== "_self")) return
    if (normalizePath(href) === normalizePath(pathname)) return
    if (hasPrefetched.current) return
    hasPrefetched.current = true
    // kind "full": fetches the page's DATA, not just the shell down to its loading.tsx
    router.prefetch(href, {
      kind: "full",
      onInvalidate: () => {
        hasPrefetched.current = false
      },
    })
  }

  // pointerdown: on touch it fires about 100ms before the click
  const handlePointerDown = () => prefetchOnIntent()
  // pointerenter: mouse only (a touch also fires pointerenter, right before pointerdown)
  const handlePointerEnter = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "mouse") prefetchOnIntent()
  }

  const handleClick = async (event: MouseEvent<HTMLAnchorElement>) => {
    // 1. Modified clicks (new tab, new window) keep their native behaviour
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      onClick?.(event)
      return
    }
    // 2. Downloads and links opening elsewhere than this tab
    if (download || (target && target !== "_self")) {
      onClick?.(event)
      return
    }
    // 3. External URLs and pure "#anchor" links: native behaviour
    if (EXTERNAL_LINK_PATTERN.test(href) || href.startsWith("#")) {
      onClick?.(event)
      return
    }

    // 4. SAME PAGE: no transition, otherwise the exit animation would run with no incoming
    // page and leave the content permanently invisible.
    if (normalizePath(href) === normalizePath(pathname)) {
      event.preventDefault()
      const hash = getHash(href)
      const section = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
      if (section) {
        window.history.pushState(null, "", href)
        scrollToElement(section)
      } else {
        scrollToTop()
      }
      onClick?.(event)
      return
    }

    // 5-8. Different page: fade out, navigate, THEN run the consumer's onClick
    // (a consumer closing a menu must not do it before the page has changed).
    event.preventDefault()
    await navigateTo(href)
    onClick?.(event)
  }

  return { handleClick, handlePointerDown, handlePointerEnter }
}
