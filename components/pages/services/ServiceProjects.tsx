"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { SERVICE_PAGE_COPY } from "@/constants/service-page.constants"
import type { ServiceProject } from "@/types/service"
import { projectCover } from "@/utils/service-photos"

// The photo viewer only opens on demand: its own chunk (14-PERFORMANCE)
const ImageLightbox = dynamic(() => import("@/components/ui/ImageLightbox").then((m) => m.ImageLightbox))

interface ServiceProjectsProps {
  projects: ServiceProject[]
  // Every photo of the service: the covers avoid the ones already in the hero
  serviceImages: string[]
}

// "Nos chantiers": the real jobs of this service (name and year, from the previous site's
// project folders), on the white ground. Each job: a cover photo not already shown in the hero,
// square corners, then its name and year. Clicking the photo opens that job's own photos in the
// lightbox (many are not in the service gallery list, so the job keeps its own viewer).
// 1 column on a phone, 2 on a tablet, 3 from lg. Renders nothing when the service has no job.
export function ServiceProjects({ projects, serviceImages }: ServiceProjectsProps) {
  // Index of the job whose photos are open in the lightbox, null while it is closed
  const [openProject, setOpenProject] = useState<number | null>(null)
  // Photo shown inside that job's set
  const [photoIndex, setPhotoIndex] = useState(0)

  if (projects.length === 0) return null
  const zoomed = projects[openProject ?? 0]

  return (
    <section aria-labelledby="service-projects-title" className="w-full px-6 pb-20 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <h2 id="service-projects-title" className="text-title font-sans [word-spacing:-0.12em] text-text mb-10">
          {SERVICE_PAGE_COPY.projectsTitle}
        </h2>

        <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const cover = projectCover(project.images, serviceImages)
            return (
              <li key={project.title} data-anim="scroll-reveal" className="invisible">
                <Button
                  variant="bare"
                  size="none"
                  onClick={() => {
                    setPhotoIndex(project.images.indexOf(cover))
                    setOpenProject(index)
                  }}
                  aria-label={`${SERVICE_PAGE_COPY.zoomLabel} : ${project.title}, ${project.year}`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden"
                >
                  <Image
                    src={cover}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw"
                    placeholder="blur"
                    blurDataURL={IMAGE_BLUR_DATA_URL}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Button>
                <h3 className="text-card-title text-text mt-5 mb-1">{project.title}</h3>
                <p className="text-body text-text-muted">{project.year}</p>
              </li>
            )
          })}
        </ul>
      </div>

      <ImageLightbox
        images={zoomed.images}
        activeIndex={openProject === null ? null : photoIndex}
        altPrefix={zoomed.title}
        onChange={setPhotoIndex}
        onClose={() => setOpenProject(null)}
      />
    </section>
  )
}
