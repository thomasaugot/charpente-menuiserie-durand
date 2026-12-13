import { appConfig } from "@/config/app.config"
import { AREA_PAGES } from "@/constants/area-pages.constants"
import { ADDRESS, EMAIL, HOURS, PHONE_DISPLAY } from "@/constants/contact.constants"
import { FIRM_NAME } from "@/constants/site.constants"
import { listServices } from "@/utils/services-list"

// /llms.txt: a plain-text summary of the firm for AI assistants and AI search engines
// (ChatGPT, Perplexity, Claude, Gemini...), following the llms.txt convention. Built from the
// same constants as the pages, so it never says anything the site does not.
export const dynamic = "force-static"

export function GET() {
  const base = appConfig.siteUrl
  const services = listServices()
    .map((service) => `- [${service.title}](${base}/services/${service.slug}): ${service.description}`)
    .join("\n")
  const areas = AREA_PAGES.map((area) => `- [${area.heading}](${base}/charpentier/${area.slug})`).join("\n")
  const hours = HOURS.map((line) => `${line.day} : ${line.time}`).join(", ")

  const body = `# ${FIRM_NAME}

> SARL de charpente et menuiserie créée en 2020 à Missillac (44780), en Loire-Atlantique. Interventions partout en Loire-Atlantique et dans le Morbihan, à environ une heure de Missillac, de la presqu'île de Saint-Nazaire jusqu'à Vannes et jusqu'à Nantes. Charpentes préparées à l'atelier, levées et posées par notre propre équipe. Devis gratuit, assurance décennale.

- Adresse : ${ADDRESS.full}
- Téléphone : ${PHONE_DISPLAY}
- E-mail : ${EMAIL}
- Horaires : ${hours}
- Devis : ${base}/contact

## Services

${services}

## Zones d'intervention

${areas}

## Pages

- [Accueil](${base}/)
- [Tous nos services](${base}/services)
- [Nos réalisations](${base}/realisations)
- [Contact et devis](${base}/contact)
`

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
