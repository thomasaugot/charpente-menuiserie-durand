import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { AreaClient } from "@/components/pages/area/AreaClient"
import { AREA_PAGES } from "@/constants/area-pages.constants"
import { buildAreaMetadata, buildAreaSchema, findArea, otherAreas } from "@/utils/area-page"
import { listServices } from "@/utils/services-list"
import { serializeJsonLd } from "@/utils/seo-utils"

// Next 16: `params` is a Promise
interface AreaPageProps {
  params: Promise<{ zone: string }>
}

// One static local page per sector (constants/area-pages.constants.ts), built at deploy time.
// These pages answer searches such as "charpentier Loire-Atlantique" or
// "entreprise charpente Pontchâteau".
export function generateStaticParams() {
  return AREA_PAGES.map((area) => ({ zone: area.slug }))
}

// Unknown sector: 404 instead of rendering on demand
export const dynamicParams = false

export async function generateMetadata({ params }: AreaPageProps): Promise<Metadata> {
  const { zone } = await params
  const area = findArea(zone)
  return area ? buildAreaMetadata(area) : {}
}

export default async function AreaPage({ params }: AreaPageProps) {
  const { zone } = await params
  const area = findArea(zone)
  if (!area) notFound()

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildAreaSchema(area)) }} />
      <AreaClient area={area} services={listServices()} otherAreas={otherAreas(area.slug)} />
    </>
  )
}
