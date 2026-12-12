// A service shown in the numbered list of the home page "Nos Services" section.
export interface HomeService {
  id: number
  title: string
  // Page of the service: /services/<slug>
  endPoint: string
  // The three photos shown on the right while this service is hovered
  panels: string[]
}

// How ONE of the three photos of the services showcase is placed, sized and rotated.
// All values are Tailwind classes, so no inline style is needed.
export interface ServicePanelLayout {
  // Position, width, aspect ratio, rotation and corner radius of the photo frame
  frameClassName: string
  // Which part of the photo stays visible when it is cropped (object-top, object-bottom...)
  objectClassName: string
  // `sizes` attribute of next/image for this frame
  sizes: string
}
