// no-unit-test: one browser call, nothing to assert in Node
// Full page reload: the only reliable retry once the root layout itself has crashed
// (app/global-error.tsx replaces it, so Next's reset() has nothing left to re-render).
export function reloadPage(): void {
  window.location.reload()
}
