// One real job on the "Nos réalisations" page: built from constants/service-projects.constants.ts
// (the project folders of the previous site), each job once, with every service it belongs to.
export interface Realisation {
  title: string
  year: number
  images: string[]
  // Services this job is listed under (a job can cover several trades)
  services: { slug: string; title: string }[]
}
