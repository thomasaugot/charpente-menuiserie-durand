// no-unit-test: thin wrapper around console, nothing to assert in Node
// The only place allowed to call console.*. Everything else imports `logger`.
// log/warn are silent in production; errors always go through.

import { appConfig } from "@/config/app.config"

const isDev = appConfig.isDev

export const logger = {
  log: (...args: unknown[]) => {
    if (isDev) console.log("[CMD]", ...args)
  },
  warn: (...args: unknown[]) => {
    if (isDev) console.warn("[CMD]", ...args)
  },
  error: (...args: unknown[]) => console.error("[CMD]", ...args),
}
