// Postal address of the company.
export interface Address {
  street: string
  city: string
  full: string
}

// Opening hours for one day, e.g. { day: "Lundi", time: "08h00 - 18h30" }.
export interface OpeningHours {
  day: string
  time: string
}

// Links to the company's social network pages.
export interface SocialLinks {
  facebook: string
  instagram: string
}

// Values typed by the visitor in the contact form.
export interface ContactFormValues {
  name: string
  email: string
  phone: string
  message: string
}

// Error message of each invalid field of the contact form (a field with no error is valid).
export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>
