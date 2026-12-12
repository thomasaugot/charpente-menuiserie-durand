// no-unit-test: two DOM calls, checked by keyboard in the accessibility pass
// What the skip link does when pressed: move the keyboard focus to the target (the <main>,
// tabIndex -1, so focus lands there without the page jumping) and scroll it into view.
// Returns false when the target is missing, so the link keeps its native "#id" behaviour.
export function skipToContent(targetId: string): boolean {
  const target = document.getElementById(targetId)
  if (!target) return false
  target.focus({ preventScroll: true })
  target.scrollIntoView({ behavior: "smooth", block: "start" })
  return true
}
