// Maximum length of each contact form field. The browser enforces it with maxLength and the
// submit handler checks it again (a bot can ignore the attribute).
export const CONTACT_FORM_LIMITS = {
  name: 120,
  phone: 30,
  email: 254,
  message: 5000,
} as const

// Messages shown to the visitor, in the site's language.
export const CONTACT_FORM_MESSAGES = {
  required: "Veuillez remplir tous les champs.",
  fieldRequired: "Ce champ est obligatoire.",
  emailInvalid: "Veuillez saisir une adresse email valide.",
  tooLong: "Ce champ est trop long.",
  success: "Message envoyé!",
  failure: "Echec lors de l'envoi, veuillez réessayer",
} as const
