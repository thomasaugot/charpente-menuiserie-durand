import Image from "next/image"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import type { HomeAboutPhoto } from "@/types/home"

interface HomeAboutMosaicPhotoProps {
  photo: HomeAboutPhoto
  sizes: string
  // Grid placement and height of the tile, set by HomeAbout
  className: string
  // Optional focal point of the crop
  imageClassName?: string
}

// One photo tile of the "Qui sommes-nous ?" mosaic: square corners, fills its grid cell.
// Rises in on scroll (run by HomeClient).
export function HomeAboutMosaicPhoto({ photo, sizes, className, imageClassName = "object-center" }: HomeAboutMosaicPhotoProps) {
  return (
    <div data-anim="scroll-reveal" className={`invisible relative overflow-hidden ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        blurDataURL={IMAGE_BLUR_DATA_URL}
        className={`object-cover ${imageClassName}`}
      />
    </div>
  )
}
