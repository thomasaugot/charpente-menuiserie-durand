import { HomeClient } from "@/components/pages/home/HomeClient"

// Home page (Server Component, no directive). The Navbar is mounted by the layout (outside
// PageShell), the entrance and the <main> landmark by PageShell; everything client-side
// lives in HomeClient (PageClient pattern, 04-CLIENT_SERVER).
export default function Home() {
  return <HomeClient />
}
