"use client"

import { useId, type ReactNode } from "react"
import { useModalDialog } from "@/hooks/useModalDialog"
import type { ModalChoreography } from "@/types/modal"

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
  // How it opens and closes (default "fade"; the photo viewer uses "lightbox")
  choreography?: ModalChoreography
}

// A full-screen modal built on the native <dialog>. showModal() gives, for free: focus moved
// inside and trapped, Escape closes, focus returned to the opener, the rest of the page made
// inert, and the TOP LAYER (above everything: no portal, no z-index needed).
// useModalDialog drives it (fades, focus, scroll lock); this file only renders it.
export function Modal({
  isOpen,
  onClose,
  title,
  children,
  className = "",
  id,
  exitOffsetY = 0,
  onClosed,
  choreography = "fade",
}: ModalProps) {
  const titleId = useId()
  // The dialog always has an id: the fades find it by it (the caller's id, or a generated one)
  const generatedId = useId()
  const dialogId = id ?? generatedId
  const { dialogRef, handleCancel, handleClick } = useModalDialog({
    dialogId,
    isOpen,
    onClose,
    exitOffsetY,
    onClosed,
    choreography,
  })

  return (
    <dialog
      ref={dialogRef}
      id={dialogId}
      aria-labelledby={titleId}
      // Fallback focus target when the dialog holds no button
      tabIndex={-1}
      onCancel={handleCancel}
      onClick={handleClick}
      // Lenis must not scroll the page behind the dialog
      data-lenis-prevent
      className={`m-0 hidden outline-none h-dvh max-h-none w-dvw max-w-none overflow-hidden border-0 p-0 backdrop:bg-transparent open:flex open:flex-col ${className}`}
    >
      {/* A plain paragraph, not a heading: a hidden h2 would sit before the page's h1 (menu) or
          between two sections (lightbox) and break the heading outline. aria-labelledby names the dialog. */}
      <p id={titleId} className="sr-only">
        {title}
      </p>
      {children}
    </dialog>
  )
}
