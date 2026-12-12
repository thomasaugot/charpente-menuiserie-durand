"use client"

import { useEffect, useId, useRef, type MouseEvent, type ReactNode, type SyntheticEvent } from "react"
import { gsap } from "@/lib/gsap"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import { useScroll } from "@/hooks/useScroll"
import { fadeModalIn, fadeModalOut, hideModalForOpening } from "@/utils/animations/modal-fade"

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  // Names the dialog for screen readers. Not displayed (sr-only): the content has its own design.
  title: string
  children: ReactNode
  // Look of the dialog itself (background, blur): added to the full-screen frame
  className?: string
  id?: string
  // px the dialog drifts (vertically) while it fades out. 0 = a plain fade.
  exitOffsetY?: number
  // Called once the closing fade is over and the dialog is really closed: the place to
  // unmount content that had to stay visible during the fade
  onClosed?: () => void
}

// A full-screen modal built on the native <dialog>. showModal() gives, for free: focus moved
// inside and trapped, Escape closes, focus returned to the opener, the rest of the page made
// inert, and the TOP LAYER (above everything: no portal, no z-index needed).
export function Modal({
  isOpen,
  onClose,
  title,
  children,
  className = "",
  id,
  exitOffsetY = 0,
  onClosed,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const { preference } = useMotionPreference()
  const { lockScroll, unlockScroll } = useScroll()
  const reduced = preference === "reduced"

  // The parent's callbacks change on every render: read them through a ref so the effect
  // below only re-runs when isOpen really flips (a re-run would restart the fade)
  const onClosedRef = useRef(onClosed)
  useEffect(() => {
    onClosedRef.current = onClosed
  }, [onClosed])

  // isOpen drives the native dialog. Opening fades the dialog in; closing fades it out and
  // only then calls dialog.close(). Reopening during the fade picks up where it was.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen) {
      if (!dialog.open) {
        hideModalForOpening(dialog, reduced)
        dialog.showModal()
      }
      fadeModalIn(dialog, reduced)
    } else if (dialog.open) {
      fadeModalOut(dialog, reduced, exitOffsetY, () => {
        dialog.close()
        onClosedRef.current?.()
      })
    }
    return () => {
      gsap.killTweensOf(dialog)
    }
  }, [isOpen, reduced, exitOffsetY])

  // <dialog> does not lock the page scroll by itself: ScrollContext stops Lenis and
  // freezes the document while the dialog is open (07-UI_PRIMITIVES)
  useEffect(() => {
    if (!isOpen) return
    lockScroll()
    return unlockScroll
  }, [isOpen, lockScroll, unlockScroll])

  // Escape: let the parent decide (it flips isOpen), do not let the browser close it behind React
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault()
    onClose()
  }

  // A click on the dialog itself (not on its content) is a click on the backdrop
  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      id={id}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClick={handleClick}
      // Lenis must not scroll the page behind the dialog
      data-lenis-prevent
      className={`m-0 hidden h-dvh max-h-none w-dvw max-w-none overflow-hidden border-0 p-0 backdrop:bg-transparent open:flex open:flex-col ${className}`}
    >
      <h2 id={titleId} className="sr-only">
        {title}
      </h2>
      {children}
    </dialog>
  )
}
