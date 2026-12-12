import dynamic from "next/dynamic"
import { HomeHero } from "@/components/pages/home/HomeHero"

// Everything below the first screen is loaded as separate chunks (still rendered on the
// server: the HTML is complete, only the JavaScript arrives later).
const HomeServices = dynamic(() => import("@/components/pages/home/HomeServices").then((m) => m.HomeServices))
const HomeGallery = dynamic(() => import("@/components/pages/home/HomeGallery").then((m) => m.HomeGallery))
const HomeTestimonials = dynamic(() =>
  import("@/components/pages/home/HomeTestimonials").then((m) => m.HomeTestimonials),
)
const HomeContact = dynamic(() => import("@/components/pages/home/HomeContact").then((m) => m.HomeContact))

// Home page (Server Component). The Navbar is mounted by the layout (outside PageShell), the
// entrance and the <main> landmark by PageShell: this page only lists its sections.
export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeServices />
      <HomeGallery />
      <HomeTestimonials />
      <HomeContact />
    </>
  )
}
