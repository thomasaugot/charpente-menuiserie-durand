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
  // "?? ''" only satisfies the EmailJS types (send/init require a string); a missing
  // variable still fails at send time, exactly as before.
  emailjs: {
    serviceId: process.env.NEXT_PUBLIC_SERVICE_ID ?? "",
    templateId: process.env.NEXT_PUBLIC_TEMPLATE_ID ?? "",
    // Read by emailjs.init() in the contact section.
    publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY ?? "",
    // EmailJS public key passed as 4th argument of emailjs.send() by the contact form.
    // It was hard-coded there; it is a public identifier (it ships to the browser anyway).
    sendPublicKey: "tJE4pvbpWA5LNecY3",
  },
} as const
