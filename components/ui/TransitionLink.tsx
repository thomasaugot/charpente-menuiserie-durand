"use client"

// Drop-in replacement for next/link: every internal link of the app goes through here so
// the page crossfades instead of cutting. Click order is non-negotiable (06-TRANSITIONS.md).
import Link from "next/link"
import { usePathname } from "next/navigation"
import type { ComponentProps, MouseEvent } from "react"
import { usePageTransition } from "@/hooks/usePageTransition"
import { useScroll } from "@/hooks/useScroll"
import { getHash, normalizePath } from "@/utils/path"

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string
}

// External and special schemes are left entirely to the browser
const EXTERNAL_PATTERN = /^(https?:|mailto:|tel:)/

export function TransitionLink({ href, onClick, target, download, ...props }: TransitionLinkProps) {
  const pathname = usePathname()
  const { navigateTo } = usePageTransition()
  const { scrollToTop, scrollToElement } = useScroll()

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
    if (EXTERNAL_PATTERN.test(href) || href.startsWith("#")) {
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

  return <Link href={href} target={target} download={download} onClick={handleClick} {...props} />
}
