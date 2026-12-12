import type { HomeService, ServicePanelLayout } from "@/types/home"

// The 5 distinct spatial arrangements of the three photos shown next to the service list.
// Each service gets one of them (cycled with the index of the service).
// Photo 1: large, photo 2: large and offset, photo 3: small, overlapping the other two.
export const SERVICE_PANEL_LAYOUTS: ServicePanelLayout[][] = [
  [
    { frameClassName: "top-0 left-0 w-[68%] aspect-square -rotate-2 rounded-2xl", objectClassName: "object-top", sizes: "34vw" },
    { frameClassName: "bottom-0 right-0 w-[60%] aspect-4/3 rotate-[1.5deg] rounded-3xl", objectClassName: "object-bottom", sizes: "30vw" },
    { frameClassName: "top-[44%] left-[6%] w-[40%] aspect-square rotate-3 rounded-xl", objectClassName: "object-center", sizes: "20vw" },
  ],
  [
    { frameClassName: "top-[2%] right-0 w-[65%] aspect-square rotate-[1.5deg] rounded-3xl", objectClassName: "object-top", sizes: "33vw" },
    { frameClassName: "bottom-0 left-0 w-[62%] aspect-4/3 -rotate-2 rounded-2xl", objectClassName: "object-bottom", sizes: "31vw" },
    { frameClassName: "top-[40%] right-[3%] w-[38%] aspect-square -rotate-3 rounded-xl", objectClassName: "object-center", sizes: "19vw" },
  ],
  [
    { frameClassName: "top-0 left-[4%] w-[66%] aspect-4/3 -rotate-[1.5deg] rounded-2xl", objectClassName: "object-top", sizes: "33vw" },
    { frameClassName: "bottom-[2%] right-0 w-[63%] aspect-square rotate-1 rounded-3xl", objectClassName: "object-bottom", sizes: "32vw" },
    { frameClassName: "top-[36%] left-0 w-[38%] aspect-square rotate-[2.5deg] rounded-xl", objectClassName: "object-center", sizes: "19vw" },
  ],
  [
    { frameClassName: "bottom-0 left-0 w-[67%] aspect-square rotate-1 rounded-3xl", objectClassName: "object-bottom", sizes: "34vw" },
    { frameClassName: "top-0 right-0 w-[62%] aspect-4/3 -rotate-[1.5deg] rounded-2xl", objectClassName: "object-top", sizes: "31vw" },
    { frameClassName: "bottom-[6%] right-[2%] w-[38%] aspect-square -rotate-[2.5deg] rounded-xl", objectClassName: "object-center", sizes: "19vw" },
  ],
  [
    { frameClassName: "top-0 left-0 w-[68%] aspect-square -rotate-1 rounded-2xl", objectClassName: "object-top", sizes: "34vw" },
    { frameClassName: "bottom-0 left-[10%] w-[60%] aspect-4/3 rotate-[1.5deg] rounded-3xl", objectClassName: "object-bottom", sizes: "30vw" },
    { frameClassName: "top-[32%] right-0 w-[38%] aspect-square -rotate-2 rounded-xl", objectClassName: "object-center", sizes: "19vw" },
  ],
]

// The numbered list of the home page "Nos Services" section.
export const HOME_SERVICES: HomeService[] = [
  { id: 1,  title: "Charpente traditionnelle",    endPoint: "/services/charpente-traditionelle",      panels: ["/assets/images/charpente-traditionelle/img2.webp",  "/assets/images/charpente-traditionelle/img14.webp", "/assets/images/charpente-traditionelle/img22.webp"] },
  { id: 2,  title: "Charpente industrielle",      endPoint: "/services/charpente-industrielle",       panels: ["/assets/images/charpente-industrielle/img2.webp",   "/assets/images/charpente-industrielle/img4.webp",   "/assets/images/charpente-industrielle/img6.webp"] },
  { id: 3,  title: "Extension / maison ossature", endPoint: "/services/extension-ou-maison-ossature", panels: ["/assets/images/extension-maison-ossature/img1.webp", "/assets/images/extension-maison-ossature/img3.webp", "/assets/images/extension-maison-ossature/img6.webp"] },
  { id: 4,  title: "Préau",                       endPoint: "/services/preau",                        panels: ["/assets/images/préau/img1.webp",                    "/assets/images/préau/img2.webp",                    "/assets/images/préau/img3.webp"] },
  { id: 5,  title: "Carport",                     endPoint: "/services/carport",                      panels: ["/assets/images/carport/img1.webp",                  "/assets/images/carport/img3.webp",                  "/assets/images/carport/img4.webp"] },
  { id: 6,  title: "Terrasse",                    endPoint: "/services/terrasse",                     panels: ["/assets/images/terrasse/img1.webp",                 "/assets/images/terrasse/img4.webp",                 "/assets/images/terrasse/img6.webp"] },
  { id: 7,  title: "Aménagement des combles",     endPoint: "/services/amenagement-des-combles",      panels: ["/assets/images/aménagement-combles/img1.webp",       "/assets/images/aménagement-combles/img2.webp",       "/assets/images/aménagement-combles/img4.webp"] },
  { id: 8,  title: "Menuiserie extérieure",       endPoint: "/services/menuiserie-exterieure",        panels: ["/assets/images/menuiserie-extérieure/img2.webp",    "/assets/images/menuiserie-extérieure/img3.webp",    "/assets/images/menuiserie-extérieure/img4.webp"] },
  { id: 9,  title: "Bardages",                    endPoint: "/services/bardage",                      panels: ["/assets/images/bardage/img1.webp",                  "/assets/images/bardage/img4.webp",                  "/assets/images/bardage/img8.webp"] },
  { id: 10, title: "Solivage porteur",            endPoint: "/services/solivage-porteur",             panels: ["/assets/images/solivage-porteur/img1.webp",         "/assets/images/solivage-porteur/img2.webp",         "/assets/images/solivage-porteur/img3.webp"] },
  { id: 11, title: "Menuiserie Générale",         endPoint: "/services/menuiserie-generale",          panels: ["/assets/images/menuiserie-générale/img1.webp",      "/assets/images/menuiserie-générale/img3.webp",      "/assets/images/menuiserie-générale/img4.webp"] },
]
