"use client"

import dynamic from "next/dynamic"
import Image from "next/image"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { ButtonLink } from "@/components/ui/ButtonLink"
import { IconArrowRight } from "@/components/ui/Icons"
import { HOME_PROJECT_COUNT, HOME_PROJECTS_COPY, PROJECT_THUMB_COUNT } from "@/constants/home-projects.constants"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { HomeProjectsCarousel } from "@/components/pages/home/HomeProjectsCarousel"
import type { ZoomedProjectPhoto } from "@/types/home"
import { latestRealisations } from "@/utils/realisations"

// The photo viewer only opens on demand: its own chunk (14-PERFORMANCE)
const ImageLightbox = dynamic(() => import("@/components/ui/ImageLightbox").then((m) => m.ImageLightbox))

// "Nos dernières réalisations": three jobs, each a large photo with three thumbnails under it
// and its title, categories and year below (no card box, square corners, like the services
// grid). Any photo opens the job's photos in the lightbox. Then the whole gallery in a strip.
// The latest jobs, taken from the réalisations so the home page follows new jobs by itself
const HOME_PROJECTS = latestRealisations(HOME_PROJECT_COUNT)

export function HomeProjects() {
  // The job and photo open in the lightbox, null while it is closed
  const [zoomed, setZoomed] = useState<ZoomedProjectPhoto | null>(null)
  const zoomedProject = HOME_PROJECTS[zoomed?.projectIndex ?? 0]

  return (
    <section id="gallery" aria-labelledby="projects-title" className="bg-bg py-20">
      {/* Same left edge as every section: padding outside, max-w-7xl inside. The photo strip below stays edge to edge. */}
      <div className="px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div data-anim="scroll-reveal" className="invisible mb-16 max-w-3xl">
          <h2 id="projects-title" className="text-title font-sans [word-spacing:-0.12em] text-text mb-6">
            {HOME_PROJECTS_COPY.title}
          </h2>
          <p className="text-intro text-text-muted">{HOME_PROJECTS_COPY.lead}</p>
        </div>

        <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {HOME_PROJECTS.map((project, projectIndex) => {
            const hiddenCount = project.images.length - 1 - PROJECT_THUMB_COUNT
            return (
              <li
                key={project.title}
                data-anim="scroll-reveal"
                className="invisible"
              >
                {/* Large photo */}
                <Button
                  variant="bare"
                  size="none"
                  onClick={() => setZoomed({ projectIndex, imageIndex: 0 })}
                  aria-label={`${HOME_PROJECTS_COPY.openLabel} : ${project.title}`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden"
                >
                  <Image
                    src={project.images[0]}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw"
                    quality={75}
                    placeholder="blur"
                    blurDataURL={IMAGE_BLUR_DATA_URL}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Button>

                <div className="pt-1">
                  {/* Three thumbnails, the last one showing how many photos are left */}
                  <div className="mb-5 grid grid-cols-3 gap-1">
                    {project.images.slice(1, 1 + PROJECT_THUMB_COUNT).map((src, thumbIndex) => (
                      <Button
                        key={src}
                        variant="bare"
                        size="none"
                        onClick={() => setZoomed({ projectIndex, imageIndex: thumbIndex + 1 })}
                        aria-label={`${project.title}, ${HOME_PROJECTS_COPY.photo} ${thumbIndex + 2}`}
                        className="group relative aspect-square overflow-hidden"
                      >
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="(min-width: 64rem) 10vw, 30vw"
                          quality={60}
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {thumbIndex === PROJECT_THUMB_COUNT - 1 && hiddenCount > 0 && (
                          <span className="bg-ink/70 text-button font-display text-paper absolute inset-0 flex items-center justify-center">
                            +{hiddenCount}
                          </span>
                        )}
                      </Button>
                    ))}
                  </div>

                  <h3 className="text-card-title-sm text-text mb-1">{project.title}</h3>
                  <p className="text-body-sm font-display text-primary-text mb-3">
                    {project.services.map((service) => service.title).join(", ")}, {project.year}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-body-sm font-display">
                      {project.images.length} {project.images.length > 1 ? HOME_PROJECTS_COPY.photos : HOME_PROJECTS_COPY.photo}
                    </span>
                    <Button
                      variant="bare"
                      size="none"
                      onClick={() => setZoomed({ projectIndex, imageIndex: 0 })}
                      className="text-button font-display text-primary-text inline-flex items-center gap-1 transition-[gap] duration-200 hover:gap-2"
                    >
                      {HOME_PROJECTS_COPY.openLabel}
                      <IconArrowRight className="size-3.5 shrink-0" />
                    </Button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        {/* Every job has its own page: /realisations */}
        <ButtonLink href={HOME_PROJECTS_COPY.allAction.href} size="lg" className="group mt-14 shadow-lg">
          {HOME_PROJECTS_COPY.allAction.label}
          <IconArrowRight className="size-4.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
        </ButtonLink>
      </div>
      </div>

      <HomeProjectsCarousel />

      <ImageLightbox
        images={zoomedProject.images}
        activeIndex={zoomed?.imageIndex ?? null}
        altPrefix={zoomedProject.title}
        onChange={(imageIndex) => setZoomed({ projectIndex: zoomed?.projectIndex ?? 0, imageIndex })}
        onClose={() => setZoomed(null)}
      />
    </section>
  )
}
