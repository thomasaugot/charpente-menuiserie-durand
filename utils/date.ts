// no-unit-test: vitest is not installed in this project (no test script by decision, 2026-12)
// The current year, for the footer copyright line. Called by the root layout at render time.
export function getCurrentYear(): number {
  return new Date().getFullYear()
}
