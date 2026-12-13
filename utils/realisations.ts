// no-unit-test: vitest is not installed in this project (no test script by decision, 2026-12)
// Data of the "Nos réalisations" page, derived from the real jobs of each service page.
import { services } from "@/constants/services.constants"
import { SERVICE_PROJECTS } from "@/constants/service-projects.constants"
import type { Realisation } from "@/types/realisation"

// Every job once (a job listed under two services is merged, keyed by its title), with the
// services it belongs to, most recent first. Nothing is added to what the folders say.
export function allRealisations(): Realisation[] {
  const byTitle = new Map<string, Realisation>()
  for (const [slug, projects] of Object.entries(SERVICE_PROJECTS)) {
    for (const project of projects) {
      const existing = byTitle.get(project.title)
      const service = { slug, title: services[slug]?.title ?? slug }
      if (existing) {
        existing.services.push(service)
        existing.images = [...new Set([...existing.images, ...project.images])]
      } else {
        byTitle.set(project.title, { ...project, images: [...project.images], services: [service] })
      }
    }
  }
  return [...byTitle.values()].sort((a, b) => b.year - a.year)
}

// The services that have at least one job, in the site's service order: the filter buttons
export function realisationFilters(realisations: Realisation[]): { slug: string; title: string }[] {
  const used = new Set(realisations.flatMap((job) => job.services.map((service) => service.slug)))
  return Object.keys(services)
    .filter((slug) => used.has(slug))
    .map((slug) => ({ slug, title: services[slug].title }))
}

// The jobs shown for a filter (null = all)
export function filterRealisations(realisations: Realisation[], serviceSlug: string | null): Realisation[] {
  if (!serviceSlug) return realisations
  return realisations.filter((job) => job.services.some((service) => service.slug === serviceSlug))
}

// The most recent jobs, for the home page's "Nos dernières réalisations" (newest first)
export function latestRealisations(count: number): Realisation[] {
  return allRealisations().slice(0, count)
}
