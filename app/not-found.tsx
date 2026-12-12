import type { Metadata } from "next"
import { NOT_FOUND } from "@/constants/ui.constants"
import { NotFoundClient } from "@/components/pages/not-found/NotFoundClient"

export const metadata: Metadata = {
  title: NOT_FOUND.metaTitle,
}

// 404 page: shown for unknown URLs and whenever a page calls notFound() (unknown service slug).
// Server Component: the page itself is NotFoundClient (PageClient pattern, 04-CLIENT_SERVER).
export default function NotFound() {
  return <NotFoundClient />
}
