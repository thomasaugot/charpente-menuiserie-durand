import { PHONE_DISPLAY } from "@/constants/contact.constants"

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
  success: "Message envoyé, nous vous répondons rapidement.",
  // Shown when EmailJS refuses the message. It gives the visitor a way out: the phone number
  // (read from contact.constants, never typed twice).
  failure: `Échec de l'envoi. Réessayez ou appelez-nous au ${PHONE_DISPLAY}.`,
} as const

// Name under which the form raises its toasts, so a new attempt clears the previous answer
export const CONTACT_FORM_TOAST_SOURCE = "contact-form"

// Labels and examples of the four fields, the honeypot and the submit button
export const CONTACT_FORM_FIELDS = {
  name: { label: "Nom", placeholder: "Jean Dupont" },
  phone: { label: "Téléphone", placeholder: "+33 6 00 00 00 00" },
  email: { label: "Email", placeholder: "jean.dupont@email.com" },
  message: { label: "Message", placeholder: "Décrivez votre projet" },
}
export const CONTACT_FORM_LABELS = {
  form: "Formulaire de contact",
  // Label of the invisible honeypot field (only bots ever read it)
  honeypot: "Ne pas remplir ce champ",
  submit: "Envoyer le message",
}
