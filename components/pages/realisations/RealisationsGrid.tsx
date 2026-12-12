import Image from "next/image"
import { Button } from "@/components/ui/Button"
import { IMAGE_BLUR_DATA_URL } from "@/constants/image-placeholder.constants"
import { REALISATION_THUMB_COUNT, REALISATIONS_COPY } from "@/constants/realisations.constants"
import type { Realisation } from "@/types/realisation"

interface RealisationsGridProps {
  realisations: Realisation[]
  // Opens the job at this index of `realisations`, on the photo at imageIndex
  onOpen: (jobIndex: number, imageIndex: number) => void
}

// The jobs, mostly photos, kept at a size the photos hold up at: 1 column on phones, 2 on
// tablets, 3 from lg. Each job: its cover photo, a row of four thumbnails (the last one shows
// "+N" when the job has more photos), then its name, year, services and number of photos.
// Any photo opens the job in the viewer at that photo. No card box, square corners, 4px gaps.
export function RealisationsGrid({ realisations, onOpen }: RealisationsGridProps) {
  return (
    <section aria-label={REALISATIONS_COPY.kicker} className="w-full px-6 pb-24 lg:px-12">
      <ul data-anim="scroll-reveal" className="invisible mx-auto grid max-w-7xl gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {realisations.map((job, jobIndex) => {
          const thumbs = job.images.slice(1, 1 + REALISATION_THUMB_COUNT)
          const hiddenCount = job.images.length - 1 - thumbs.length
          return (
            <li key={job.title}>
              <Button
                variant="bare"
                size="none"
                onClick={() => onOpen(jobIndex, 0)}
                aria-label={`${REALISATIONS_COPY.openLabel} : ${job.title}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden"
              >
                <Image
                  src={job.images[0]}
                  alt=""
                  fill
                  sizes="(min-width: 64rem) 30vw, (min-width: 48rem) 50vw, 100vw"
                  quality={75}
                  placeholder="blur"
                  blurDataURL={IMAGE_BLUR_DATA_URL}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Button>

              {thumbs.length > 0 && (
                <div className="mt-1 grid grid-cols-4 gap-1">
                  {thumbs.map((src, thumbIndex) => {
                    const isLast = thumbIndex === thumbs.length - 1
                    return (
                      <Button
                        key={src}
                        variant="bare"
                        size="none"
                        onClick={() => onOpen(jobIndex, thumbIndex + 1)}
                        aria-label={`${job.title}, ${REALISATIONS_COPY.photo} ${thumbIndex + 2}`}
                        className="group relative aspect-square overflow-hidden"
                      >
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="(min-width: 64rem) 8vw, (min-width: 48rem) 12vw, 25vw"
                          quality={60}
                          placeholder="blur"
                          blurDataURL={IMAGE_BLUR_DATA_URL}
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        {/* More photos than thumbnails: the count of the rest on the last one */}
                        {isLast && hiddenCount > 0 && (
                          <span className="bg-text/70 text-card-title text-paper absolute inset-0 flex items-center justify-center">
                            {REALISATIONS_COPY.morePhotos(hiddenCount)}
                          </span>
                        )}
                      </Button>
                    )
                  })}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 className="text-card-title text-text">{job.title}</h2>
                <p className="text-body text-text-muted tabular-nums">{job.year}</p>
              </div>
              <p className="text-body text-text-muted mt-1">
                {job.services.map((service) => service.title).join(", ")}
                <span className="text-primary-text ml-4">{REALISATIONS_COPY.photoCount(job.images.length)}</span>
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
