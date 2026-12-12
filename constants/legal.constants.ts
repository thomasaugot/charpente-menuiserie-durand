import type { LegalDocumentContent } from "@/types/legal"

// Text of the two legal pages, in French with its accents. The wording is the client's own;
// only the missing accents of the terms page and a few words of the privacy page were restored.

// /conditions-generales-utilisation
export const termsOfUse: LegalDocumentContent = {
  title: "Conditions générales d'utilisation",
  intro:
    "Bienvenue sur notre site web. En naviguant sur ce site, vous acceptez de vous conformer aux conditions générales d'utilisation suivantes. Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser notre site.",
  sections: [
  {
    title: "Utilisation du site",
    content:
      "Vous êtes autorisé à utiliser notre site web à des fins légales et de manière conforme aux présentes conditions générales. Vous acceptez de ne pas utiliser notre site à des fins illégales ou interdites par la loi.",
  },
  {
    title: "Propriété intellectuelle",
    content:
      "Tout le contenu présent sur notre site web, y compris mais sans s'y limiter, les textes, les images, les graphiques, les logos et les vidéos, est la propriété de Charpente Menuiserie Durand et est protégé par les lois sur la propriété intellectuelle.",
  },
  {
    title: "Limitation de responsabilité",
    content:
      "Nous nous efforçons de maintenir les informations présentes sur notre site web à jour et exactes. Cependant, nous ne garantissons pas l'exactitude, l'exhaustivité ou la pertinence des informations. En aucun cas, nous ne serons responsables des dommages directs, indirects, accessoires, spéciaux ou consécutifs découlant de l'utilisation ou de l'incapacité d'utiliser notre site.",
  },
  {
    title: "Modification des conditions générales",
    content:
      "Nous nous réservons le droit de modifier ces conditions générales à tout moment et sans préavis. Il est de votre responsabilité de consulter régulièrement cette page pour prendre connaissance des modifications éventuelles.",
  },
],
  closing:
    "Merci d'avoir pris connaissance de nos conditions générales d'utilisation et de notre politique de confidentialité. Si vous avez des questions, n'hésitez pas à nous contacter.",
}

// /politique-de-confidentialite
export const privacyPolicy: LegalDocumentContent = {
  title: "Politique de confidentialité",
  intro:
    "Nous attachons une grande importance à la protection de vos données personnelles. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations lorsque vous utilisez notre site web.",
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
    title: "Envoi du formulaire de contact",
    content:
      "Les messages envoyés depuis le formulaire de contact nous sont transmis par le service EmailJS, qui les achemine jusqu'à notre boîte e-mail. Ce service n'est utilisé qu'au moment où vous envoyez le formulaire.",
  },
  {
    title: "Cookies",
    content:
      "Ce site n'utilise aucun cookie publicitaire ni de mesure d'audience, et ne charge aucun service de suivi. Le seul réglage enregistré sur votre appareil est votre choix de réduire les animations, s'il a été activé : il sert uniquement au fonctionnement du site et n'est transmis à personne. Aucun bandeau de consentement n'est donc nécessaire.",
  },
  {
    title: "Protection des informations personnelles",
    content:
      "Nous prenons des mesures de sécurité appropriées pour protéger vos informations personnelles contre la perte, l'accès non autorisé, la divulgation, l'altération ou la destruction. Vous avez le droit de demander l'accès à vos données personnelles, de les rectifier, de les supprimer ou de restreindre leur traitement. Vous avez également le droit de vous opposer au traitement de vos données personnelles ou de demander leur portabilité.",
  },
],
  closing:
    "Si vous avez des questions concernant notre politique de confidentialité ou si vous souhaitez exercer vos droits en matière de protection des données, veuillez nous contacter à l'adresse suivante : charpente.menuiserie.durand@gmail.com, ou directement via notre formulaire de contact.",
}

// Small line above the h1 of the legal pages
export const LEGAL_KICKER = "Informations légales"

// Search engine descriptions of the two legal pages
export const LEGAL_META_DESCRIPTIONS = {
  terms: "Conditions générales d'utilisation du site de Charpente Menuiserie Durand, artisans charpentiers et menuisiers à Missillac (44).",
  privacy: "Politique de confidentialité de Charpente Menuiserie Durand : données collectées par le formulaire de contact, usage et vos droits.",
}

// Side column of the legal pages: who to ask, and the other legal page
export const LEGAL_ASIDE = {
  title: "Une question ?",
  lead: "Pour toute question sur ce document ou sur vos données, écrivez-nous ou appelez-nous.",
  otherTitle: "Voir aussi",
}
