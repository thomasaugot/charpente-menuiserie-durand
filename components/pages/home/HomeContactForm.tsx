"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { TextArea } from "@/components/ui/TextArea"
import { CONTACT_FORM_LIMITS, CONTACT_FORM_MESSAGES } from "@/constants/contact-form.constants"
import { sendContactEmail } from "@/services/contact-email"
import { showToast } from "@/lib/store"
import { announce } from "@/utils/announce"
import { validateContactForm } from "@/utils/contact-form-validation"
import { logger } from "@/utils/logger"
import type { ContactFormErrors, ContactFormValues } from "@/types/contact"

const EMPTY_VALUES: ContactFormValues = { name: "", phone: "", email: "", message: "" }

// The contact form of the home page: name, phone, email, message. Sent through EmailJS.
// - every field is required and checked before sending (messages under each field)
// - "website" is a honeypot: invisible to people, bots fill it, and then nothing is sent
// - every outcome (invalid, sent, failed) raises a toast AND is announced to screen readers
export function HomeContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // One change handler for the four fields: the field's name tells which value to update
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as keyof ContactFormValues
    setValues((previous) => ({ ...previous, [field]: event.target.value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    // Honeypot filled: a bot. Pretend it worked, send nothing.
    if (new FormData(event.currentTarget).get("website")) {
      setValues(EMPTY_VALUES)
      showToast(CONTACT_FORM_MESSAGES.success, "success")
      return
    }

    const foundErrors = validateContactForm(values)
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors)
      showToast(CONTACT_FORM_MESSAGES.required, "error")
      announce(CONTACT_FORM_MESSAGES.required, "assertive")
      return
    }

    setErrors({})
    setIsSubmitting(true)
    try {
      await sendContactEmail(values)
      setValues(EMPTY_VALUES)
      showToast(CONTACT_FORM_MESSAGES.success, "success")
      announce(CONTACT_FORM_MESSAGES.success)
    } catch (error) {
      logger.error("Contact form: EmailJS refused the message", error)
      showToast(CONTACT_FORM_MESSAGES.failure, "error")
      announce(CONTACT_FORM_MESSAGES.failure, "assertive")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Formulaire de contact" className="relative w-full">
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Input
          label="Nom"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Jean Dupont"
          maxLength={CONTACT_FORM_LIMITS.name}
          required
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          label="Téléphone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="+33 6 00 00 00 00"
          maxLength={CONTACT_FORM_LIMITS.phone}
          required
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
        />
      </div>

      <div className="mb-4">
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="jean.dupont@email.com"
          maxLength={CONTACT_FORM_LIMITS.email}
          required
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
      </div>

      <div className="mb-6">
        <TextArea
          label="Message"
          name="message"
          autoComplete="off"
          placeholder="Décrivez votre projet..."
          maxLength={CONTACT_FORM_LIMITS.message}
          required
          value={values.message}
          onChange={handleChange}
          error={errors.message}
        />
      </div>

      {/* Honeypot: invisible and unreachable for people and screen readers */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-website">Ne pas remplir ce champ</label>
        <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" size="md" loading={isSubmitting} className="font-display uppercase shadow-lg">
        Envoyer le message
      </Button>
    </form>
  )
}
