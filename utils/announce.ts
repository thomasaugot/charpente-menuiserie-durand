// no-unit-test: touches the DOM only (live regions), nothing to assert in Node
// Pushes a message into the LiveRegion so screen readers read it out.
// The text is cleared first so the same message twice in a row is still announced.
export function announce(message: string, politeness: "polite" | "assertive" = "polite") {
  const region = document.getElementById(politeness === "assertive" ? "live-assertive" : "live-polite")
  if (!region) return
  region.textContent = ""
  requestAnimationFrame(() => {
    region.textContent = message
  })
}
