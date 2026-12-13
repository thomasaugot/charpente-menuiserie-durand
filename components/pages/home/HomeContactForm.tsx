"use client"

import { Button } from "@/components/ui/Button"
import { Input } from "@/components/ui/Input"
import { TextArea } from "@/components/ui/TextArea"
import { CONTACT_FORM_FIELDS, CONTACT_FORM_LABELS, CONTACT_FORM_LIMITS } from "@/constants/contact-form.constants"
import { REASSURANCE } from "@/constants/contact.constants"
import { useContactForm } from "@/hooks/useContactForm"

// The contact form of the home page: name, phone, email, message. Sent through EmailJS.
// useContactForm holds the values, the checks, the honeypot and the outcomes; this file draws the fields.
export function HomeContactForm() {
  const { values, errors, isSubmitting, handleChange, handleSubmit } = useContactForm()

  return (
    <form onSubmit={handleSubmit} noValidate aria-label={CONTACT_FORM_LABELS.form} className="relative w-full">
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Input
          label={CONTACT_FORM_FIELDS.name.label}
          name="name"
          type="text"
          autoComplete="name"
          placeholder={CONTACT_FORM_FIELDS.name.placeholder}
          maxLength={CONTACT_FORM_LIMITS.name}
          required
          value={values.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          label={CONTACT_FORM_FIELDS.phone.label}
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder={CONTACT_FORM_FIELDS.phone.placeholder}
          maxLength={CONTACT_FORM_LIMITS.phone}
          required
          value={values.phone}
          onChange={handleChange}
          error={errors.phone}
        />
      </div>

      <div className="mb-4">
        <Input
          label={CONTACT_FORM_FIELDS.email.label}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder={CONTACT_FORM_FIELDS.email.placeholder}
          maxLength={CONTACT_FORM_LIMITS.email}
          required
          value={values.email}
          onChange={handleChange}
          error={errors.email}
        />
      </div>

      <div className="mb-6">
        <TextArea
          label={CONTACT_FORM_FIELDS.message.label}
          name="message"
          autoComplete="off"
          placeholder={CONTACT_FORM_FIELDS.message.placeholder}
          maxLength={CONTACT_FORM_LIMITS.message}
          required
          value={values.message}
          onChange={handleChange}
          error={errors.message}
        />
      </div>

      {/* Honeypot: invisible and unreachable for people and screen readers */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="contact-website">{CONTACT_FORM_LABELS.honeypot}</label>
        <input id="contact-website" type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Reassurance, approved by the owner: nothing else may be promised here */}
      <p className="text-body-sm font-display mb-4">
        {REASSURANCE.contactQuote} {REASSURANCE.contactInsurance}
      </p>

      <Button type="submit" size="md" loading={isSubmitting} className="font-display shadow-lg">
        {CONTACT_FORM_LABELS.submit}
      </Button>
    </form>
  )
}
