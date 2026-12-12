// no-unit-test: vitest is not installed in this project (no test script by decision, 2026-12)
import { CONTACT_FORM_LIMITS, CONTACT_FORM_MESSAGES } from "@/constants/contact-form.constants"
import type { ContactFormErrors, ContactFormValues } from "@/types/contact"

// Loose email shape: something@something.something (the mail server does the real check)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Checks every field of the contact form and returns the error of each invalid one
// (an empty object means the form can be sent).
// Rules: all four fields are required, the email must look like an email, no field may
// exceed its maximum length.
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {}
  const fields = ["name", "phone", "email", "message"] as const

  for (const field of fields) {
    const value = values[field].trim()
    if (value === "") errors[field] = CONTACT_FORM_MESSAGES.fieldRequired
    else if (value.length > CONTACT_FORM_LIMITS[field]) errors[field] = CONTACT_FORM_MESSAGES.tooLong
  }

  if (!errors.email && !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = CONTACT_FORM_MESSAGES.emailInvalid
  }

  return errors
}
