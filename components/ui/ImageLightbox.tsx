"use client"

import { useId } from "react"
import { Modal } from "@/components/ui/Modal"
import { LightboxViewer } from "@/components/ui/LightboxViewer"
import { LIGHTBOX_LABELS } from "@/constants/ui.constants"
import { useLightboxRenderedIndex } from "@/hooks/useLightboxRenderedIndex"

interface ImageLightboxProps {
  images: string[]
  // Index of the photo on screen, or null when the lightbox is closed
  activeIndex: number | null
  // Start of the alt text of the photos: "<altPrefix> 3"
  altPrefix: string
  onChange: (index: number) => void
  onClose: () => void
}

// Full-screen photo viewer shared by the home gallery and the service pages.
// The dialog (focus trap, Escape, top layer) is the Modal; the content is the LightboxViewer.
// useLightboxRenderedIndex keeps the photo on screen during the closing animation.
// Charcoal ground (the footer colour), staged open / close (choreography="lightbox").
export function ImageLightbox({ images, activeIndex, altPrefix, onChange, onClose }: ImageLightboxProps) {
  const { renderedIndex, handleChange, handleClosed } = useLightboxRenderedIndex(activeIndex, onChange)
  // Id of the dialog: the open / close / slide animations find it (and the photo inside) by it
  const dialogId = useId()

  return (
    <Modal
      isOpen={activeIndex !== null}
      onClose={onClose}
      title={LIGHTBOX_LABELS.dialog}
      id={dialogId}
      choreography="lightbox"
      className="bg-text"
      onClosed={handleClosed}
    >
      {renderedIndex !== null && (
        <LightboxViewer
          dialogId={dialogId}
          images={images}
          activeIndex={renderedIndex}
          altPrefix={altPrefix}
          onChange={handleChange}
          onClose={onClose}
        />
      )}
    </Modal>
  )
}
