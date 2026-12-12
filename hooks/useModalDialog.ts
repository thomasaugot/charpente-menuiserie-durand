"use client"

import { useEffect, useRef, type MouseEvent, type SyntheticEvent } from "react"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { useScroll } from "@/hooks/useScroll"
import { revealLightboxIn, revealLightboxOut } from "@/utils/animations/lightbox-reveal"
import { fadeModalIn, fadeModalOut, hideModalForOpening } from "@/utils/animations/modal-fade"
import type { ModalChoreography } from "@/types/modal"

interface ModalDialogOptions {
  // id of the <dialog>: the fades find it by this id (never a ref handed to GSAP, 05-ANIMATIONS)
  dialogId: string
  isOpen: boolean
  onClose: () => void
  // px the dialog drifts (vertically) while it fades out. 0 = a plain fade.
  exitOffsetY: number
  // Called once the closing fade is over and the dialog is really closed
  onClosed?: () => void
  // "fade": the whole dialog fades (mobile menu). "lightbox": the photo viewer's staged
  // open and close (utils/animations/lightbox-reveal.ts)
  choreography: ModalChoreography
}

// Drives a native <dialog> from the `isOpen` prop (the Modal component only renders it):
// - opening: showModal() (focus trap, Escape, inert page, top layer) then a fade in, and the
//   focus moved inside once the dialog is visible
// - closing: a fade out, and only then dialog.close()
// - the page scroll is locked while it is open (<dialog> does not do it by itself)
// - Escape and a click on the backdrop ask the parent to close (it flips isOpen)
export function useModalDialog({ dialogId, isOpen, onClose, exitOffsetY, onClosed, choreography }: ModalDialogOptions) {
  // The <dialog> element itself, for showModal() / close() / focus only (07-UI_PRIMITIVES)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { preference } = useMotionPreference()
  const { lockScroll, unlockScroll } = useScroll()
  const reduced = preference === "reduced"

  // The parent's callback changes on every render: read it through a ref so the effect
  // below only re-runs when isOpen really flips (a re-run would restart the fade)
  const onClosedRef = useRef(onClosed)
  useEffect(() => {
    onClosedRef.current = onClosed
  }, [onClosed])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    let focusFrame = 0
    // Cleanup of the fade started below (each fade returns its own)
    let cleanupFade: (() => void) | undefined
    if (isOpen) {
      const justOpened = !dialog.open
      if (justOpened) {
        hideModalForOpening(dialogId, reduced)
        dialog.showModal()
      }
      cleanupFade =
        choreography === "lightbox" ? revealLightboxIn(dialogId, reduced) : fadeModalIn(dialogId, reduced)
      // The dialog starts invisible for the fade, and the browser cannot focus anything
      // hidden: showModal() leaves the focus on the opener. One frame later the dialog is
      // visible: move the focus onto its first button, or onto the dialog itself.
      if (justOpened) {
        focusFrame = requestAnimationFrame(() => {
          if (!dialog.open || dialog.contains(document.activeElement)) return
          const firstButton = dialog.querySelector<HTMLElement>("button:not([disabled])")
          ;(firstButton ?? dialog).focus()
        })
      }
    } else if (dialog.open) {
      const closeForReal = () => {
        dialog.close()
        onClosedRef.current?.()
      }
      cleanupFade =
        choreography === "lightbox"
          ? revealLightboxOut(dialogId, reduced, closeForReal)
          : fadeModalOut(dialogId, reduced, exitOffsetY, closeForReal)
    }
    return () => {
      cancelAnimationFrame(focusFrame)
      cleanupFade?.()
    }
  }, [dialogId, isOpen, reduced, exitOffsetY, choreography])

  // ScrollContext stops Lenis and freezes the document while the dialog is open
  useEffect(() => {
    if (!isOpen) return
    lockScroll()
    return unlockScroll
  }, [isOpen, lockScroll, unlockScroll])

  // Escape: let the parent decide, do not let the browser close it behind React
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault()
    onClose()
  }

  // A click on the dialog itself (not on its content) is a click on the backdrop
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  return { dialogRef, handleCancel, handleClick }
}
