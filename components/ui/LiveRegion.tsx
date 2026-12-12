"use client"

// Singleton screen-reader announcer, mounted once in Providers. Anything that changes
// without a page navigation (form sent, loader gone, toast shown) calls announce().
export function LiveRegion() {
  return (
    <>
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only" id="live-polite" />
      <div role="alert" aria-live="assertive" aria-atomic="true" className="sr-only" id="live-assertive" />
    </>
  )
}
