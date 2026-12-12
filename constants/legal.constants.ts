import type { LegalDocumentContent } from "@/types/legal"

// Text of the two legal pages. Kept exactly as the client wrote it (including the missing
// accents of the terms page): changing legal wording is the client's decision, not ours.

// /conditions-generales-utilisation
export const termsOfUse: LegalDocumentContent = {
  title: "Conditions generales d'utilisation",
  intro:
    "Bienvenue sur notre site web. En naviguant sur ce site, vous acceptez de vous conformer aux conditions generales d'utilisation suivantes. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre site.",
  sections: [
  {
    title: "Utilisation du site",
    content:
      "Vous etes autorise a utiliser notre site web a des fins legales et de maniere conforme aux presentes conditions generales. Vous acceptez de ne pas utiliser notre site a des fins illegales ou interdites par la loi.",
  },
  {
    title: "Propriete intellectuelle",
    content:
      "Tout le contenu present sur notre site web, y compris mais sans s'y limiter, les textes, les images, les graphiques, les logos et les videos, est la propriete de Charpente Menuiserie Durand et est protege par les lois sur la propriete intellectuelle.",
  },
  {
    title: "Limitation de responsabilite",
    content:
      "Nous nous efforcons de maintenir les informations presentes sur notre site web a jour et exactes. Cependant, nous ne garantissons pas l'exactitude, l'exhaustivite ou la pertinence des informations. En aucun cas, nous ne serons responsables des dommages directs, indirects, accessoires, speciaux ou consecutifs decoulant de l'utilisation ou de l'incapacite d'utiliser notre site.",
  },
  {
    title: "Modification des conditions generales",
    content:
      "Nous nous reservons le droit de modifier ces conditions generales a tout moment et sans preavis. Il est de votre responsabilite de consulter regulierement cette page pour prendre connaissance des modifications eventuelles.",
  },
],
  closing:
    "Merci d'avoir pris connaissance de nos conditions generales d'utilisation et de notre politique de confidentialite. Si vous avez des questions, n'hesitez pas a nous contacter.",
}

// /politique-de-confidentialite
export const privacyPolicy: LegalDocumentContent = {
  title: "Politique de confidentialite",
  intro:
    "Nous attachons une grande importance a la protection de vos donnees personnelles. Cette politique de confidentialite explique comment nous collectons, utilisons et protegeons vos informations lorsque vous utilisez notre site web.",
  sections: [
  {
    title: "Collecte des informations personnelles",
    content:
      "Lorsque vous utilisez notre site web et que vous soumettez le formulaire de contact, nous collectons les informations suivantes : votre nom, votre adresse e-mail et votre numéro de téléphone. Nous utilisons ces informations uniquement dans le but de répondre à vos demandes et de vous fournir des informations sur nos services.",
  },
  {
    title: "Partage des informations personnelles",
    content:
      "Nous ne partageons pas vos informations personnelles avec des tiers sans votre consentement explicite. Vos données ne seront pas vendues, échangées ou louées à des tiers à des fins commerciales.",
  },
  {
    title: "Protection des informations personnelles",
    content:
      "Nous prenons des mesures de sécurité appropriées pour protéger vos informations personnelles contre la perte, l'accès non autorisé, la divulgation, l'altération ou la destruction. Vous avez le droit de demander l'accès à vos données personnelles, de les rectifier, de les supprimer ou de restreindre leur traitement. Vous avez également le droit de vous opposer au traitement de vos données personnelles ou de demander leur portabilité.",
  },
],
  closing:
    "Si vous avez des questions concernant notre politique de confidentialite ou si vous souhaitez exercer vos droits en matiere de protection des donnees, veuillez nous contacter a l'adresse suivante : charpente.menuiserie.durand@gmail.com, ou directement via notre formulaire de contact.",
}
