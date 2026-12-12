// no-unit-test: sends through EmailJS from the browser; nothing to assert in Node without the network
import emailjs from "@emailjs/browser"
import { appConfig } from "@/config/app.config"
import type { ContactFormValues } from "@/types/contact"

// Returns an EmailJS setting, or throws naming the missing environment variable
// (11-SECURITY: fail closed and loudly, never send with an empty value).
function requireEmailSetting(value: string | undefined, variableName: string): string {
  if (!value) throw new Error(`${variableName} is not set: the contact form cannot send`)
  return value
}

// Registers the EmailJS public key once the contact section is on screen.
// Missing key: nothing to register; sendContactEmail then refuses with a clear error.
export function initContactEmail(): void {
  if (!appConfig.emailjs.publicKey) return
  emailjs.init({ publicKey: appConfig.emailjs.publicKey })
}

// Sends the contact form to the company mailbox through EmailJS (browser side, no server).
// The template params are the ones the EmailJS template has always expected.
// Resolves when the mail is accepted; rejects when a setting is missing or EmailJS refuses it.
export async function sendContactEmail(values: ContactFormValues): Promise<void> {
  const serviceId = requireEmailSetting(appConfig.emailjs.serviceId, "NEXT_PUBLIC_SERVICE_ID")
  const templateId = requireEmailSetting(appConfig.emailjs.templateId, "NEXT_PUBLIC_TEMPLATE_ID")
  const publicKey = requireEmailSetting(appConfig.emailjs.publicKey, "NEXT_PUBLIC_PUBLIC_KEY")

  const templateParams = {
    to_name: "Melvyn",
    from_name: values.name,
    phone: values.phone,
    message: values.message,
    email: values.email,
  }
  await emailjs.send(serviceId, templateId, templateParams, publicKey)
}
