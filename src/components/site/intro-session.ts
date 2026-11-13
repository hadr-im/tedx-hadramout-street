/** The intro plays on every page load — never for reduced-motion users. */
export function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
