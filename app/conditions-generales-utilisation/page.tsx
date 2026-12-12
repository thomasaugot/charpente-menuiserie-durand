import { LegalDocument } from "@/components/pages/legal/LegalDocument"
import { termsOfUse } from "@/constants/legal.constants"

// /conditions-generales-utilisation: terms of use (Server Component, text lives in constants)
export default function TermsOfUsePage() {
  return <LegalDocument content={termsOfUse} />
}
