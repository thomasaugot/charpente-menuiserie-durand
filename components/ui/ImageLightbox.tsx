"use client"

import { useState } from "react"
import { Modal } from "@/components/ui/Modal"
import { LightboxViewer } from "@/components/ui/LightboxViewer"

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
export function ImageLightbox({ images, activeIndex, altPrefix, onChange, onClose }: ImageLightboxProps) {
  // Index the viewer is showing. It lags behind activeIndex on close: the parent sets
  // activeIndex to null at once, but the photo must stay on screen while the dialog fades
  // out. It is cleared by the Modal once the fade is over.
  const [renderedIndex, setRenderedIndex] = useState<number | null>(null)
  if (activeIndex !== null && activeIndex !== renderedIndex) setRenderedIndex(activeIndex)

  // During the closing fade the viewer is still mounted: its arrow keys and swipes must not
  // reopen the lightbox
  const handleChange = (index: number) => {
    if (activeIndex === null) return
    onChange(index)
  }

  return (
    <Modal
      isOpen={activeIndex !== null}
      onClose={onClose}
      title="Galerie photo"
      className="bg-ink/95 backdrop-blur-xl"
      onClosed={() => setRenderedIndex(null)}
    >
      {renderedIndex !== null && (
        <LightboxViewer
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
