"use client"

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { CONTACT_FORM_MESSAGES, CONTACT_FORM_TOAST_SOURCE } from "@/constants/contact-form.constants"
import { dismissToastsFrom, showToast } from "@/lib/store"
import { initContactEmail, sendContactEmail } from "@/services/contact-email"
import { announce } from "@/utils/announce"
import { validateContactForm } from "@/utils/contact-form-validation"
import { logger } from "@/utils/logger"
import type { ContactFormErrors, ContactFormValues } from "@/types/contact"

const EMPTY_VALUES: ContactFormValues = { name: "", phone: "", email: "", message: "" }

// Everything the contact form does (the component only draws the fields):
// - every field is required and checked before sending (messages under each field)
// - "website" is a honeypot: invisible to people, bots fill it, and then nothing is sent
// - every outcome (invalid, sent, failed) raises a toast AND is announced to screen readers
// - a new attempt clears the toasts of the previous one: never two answers on screen
// - EmailJS gets its public key when the form mounts, before the first send
export function useContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_VALUES)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    initContactEmail()
  }, [])

  // One change handler for the four fields: the field's name tells which value to update
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as keyof ContactFormValues
    setValues((previous) => ({ ...previous, [field]: event.target.value }))
    // Editing a field answers its error: clear it at once instead of waiting for the next send
    setErrors((previous) => (previous[field] ? { ...previous, [field]: undefined } : previous))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    dismissToastsFrom(CONTACT_FORM_TOAST_SOURCE)

    // Honeypot filled: a bot. Pretend it worked, send nothing.
    if (new FormData(event.currentTarget).get("website")) {
      setValues(EMPTY_VALUES)
      showToast(CONTACT_FORM_MESSAGES.success, "success", CONTACT_FORM_TOAST_SOURCE)
      announce(CONTACT_FORM_MESSAGES.success)
      return
    }

    const foundErrors = validateContactForm(values)
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors)
      showToast(CONTACT_FORM_MESSAGES.required, "error", CONTACT_FORM_TOAST_SOURCE)
      announce(CONTACT_FORM_MESSAGES.required, "assertive")
      return
    }

    setErrors({})
    setIsSubmitting(true)
    try {
      await sendContactEmail(values)
      setValues(EMPTY_VALUES)
      showToast(CONTACT_FORM_MESSAGES.success, "success", CONTACT_FORM_TOAST_SOURCE)
      announce(CONTACT_FORM_MESSAGES.success)
    } catch (error) {
      logger.error("Contact form: EmailJS refused the message", error)
      showToast(CONTACT_FORM_MESSAGES.failure, "error", CONTACT_FORM_TOAST_SOURCE)
      announce(CONTACT_FORM_MESSAGES.failure, "assertive")
    } finally {
      setIsSubmitting(false)
    }
  }

  return { values, errors, isSubmitting, handleChange, handleSubmit }
}
