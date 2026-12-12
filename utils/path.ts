// no-unit-test: vitest is not installed in this project (no test script by decision, 2026-12)
// Reduces a URL or path to its pathname so two links to the same page compare equal:
// "/services/carport?x=1#faq" and "/services/carport" both become "/services/carport".
export function normalizePath(path: string): string {
  const withoutHash = path.split("#")[0]
  const withoutQuery = withoutHash.split("?")[0]
  return withoutQuery === "" ? "/" : withoutQuery
}

// Returns the "#fragment" of a link ("/#contact" -> "#contact"), or "" when there is none.
export function getHash(path: string): string {
  const index = path.indexOf("#")
  return index === -1 ? "" : path.slice(index)
}

// True on the home page ("/"): section links scroll there, and load "/#section" elsewhere.
export function isHomePath(pathname: string): boolean {
  return pathname === "/"
}
