// The ONLY file of the project that reads process.env.
// Everything else imports `appConfig` from here.

// Canonical public URL of the site (no trailing slash). Used by metadataBase, sitemap,
// robots, canonical links and JSON-LD.
const SITE_URL = "https://www.cmdurand.fr"

export const appConfig = {
  siteUrl: SITE_URL,
  isDev: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",

  // EmailJS (contact form, sent from the browser). Names of the environment variables are
  // the ones already configured on Vercel: do not rename them.
  // NO fallback (11-SECURITY: a missing variable must fail, never degrade): a value is
  // undefined when its variable is missing, and services/contact-email.ts refuses to send,
  // naming the missing variable in the error.
  emailjs: {
    serviceId: process.env.NEXT_PUBLIC_SERVICE_ID,
    templateId: process.env.NEXT_PUBLIC_TEMPLATE_ID,
    // EmailJS account public key: registered by emailjs.init() and passed to every send
    publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY,
  },
} as const
