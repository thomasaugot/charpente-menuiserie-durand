// no-unit-test: one-line string escape, covered by the JSON-LD check in the SEO audit
// Serialises a JSON-LD object for a <script type="application/ld+json"> tag.
// A bare JSON.stringify is not safe there: the HTML parser ends the script at the first
// "</script" whatever the JSON quoting, so every "<" is escaped as its unicode form.
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
