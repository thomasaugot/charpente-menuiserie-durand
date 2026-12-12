import { LegalDocument } from "@/components/pages/legal/LegalDocument"
import { privacyPolicy } from "@/constants/legal.constants"

// /politique-de-confidentialite: privacy policy (Server Component, text lives in constants)
export default function PrivacyPolicyPage() {
  return <LegalDocument content={privacyPolicy} />
}
