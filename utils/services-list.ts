// no-unit-test: vitest is not installed in this project (no test script by decision, 2026-12)
import { servicesSubmenu } from "@/constants/navigation.constants"
import { services } from "@/constants/services.constants"
import type { ServiceSummary } from "@/types/service"

// Every service for the /services page, in the order of the navbar's services menu (so the
// page and the menu always read the same). The cover is the service's first photo.
export function listServices(): ServiceSummary[] {
  return servicesSubmenu
    .filter((item) => services[item.slug])
    .map((item) => {
      const service = services[item.slug]
      return {
        slug: item.slug,
        title: service.title,
        description: service.description,
        cover: service.images[0],
      }
    })
}

