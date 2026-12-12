// no-unit-test: sends through EmailJS from the browser; nothing to assert in Node without the network
import emailjs from "@emailjs/browser"
import { appConfig } from "@/config/app.config"
import type { ContactFormValues } from "@/types/contact"

// Registers the EmailJS public key once the contact section is on screen.
export function initContactEmail(): void {
  emailjs.init({ publicKey: appConfig.emailjs.publicKey })
}

// Sends the contact form to the company mailbox through EmailJS (browser side, no server).
// The template params are the ones the EmailJS template has always expected.
// Resolves when the mail is accepted; rejects when EmailJS refuses it.
export async function sendContactEmail(values: ContactFormValues): Promise<void> {
  const templateParams = {
    to_name: "Melvyn",
    from_name: values.name,
    phone: values.phone,
    message: values.message,
    email: values.email,
  }
  await emailjs.send(
    appConfig.emailjs.serviceId,
    appConfig.emailjs.templateId,
    templateParams,
    appConfig.emailjs.sendPublicKey,
  )
}
