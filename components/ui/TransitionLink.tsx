"use client"

// Drop-in replacement for next/link: every internal link of the app goes through here so
// the page crossfades instead of cutting. The click logic lives in useTransitionLink.
import Link from "next/link"
import type { ComponentProps } from "react"
import { useTransitionLink } from "@/hooks/useTransitionLink"

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string
}

export function TransitionLink({ href, onClick, target, download, ...props }: TransitionLinkProps) {
  const { handleClick, handlePointerDown, handlePointerEnter } = useTransitionLink({
    href,
    target,
    download,
    onClick,
  })

  // prefetch={false}: no viewport prefetch (14-PERFORMANCE, Fast navigation 4). The page's data is
  // prefetched on intent instead, on pointerdown and mouse pointerenter, by the hook.
  return (
    <Link
      href={href}
      target={target}
      download={download}
      prefetch={false}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerEnter={handlePointerEnter}
      {...props}
    />
  )
}
