/*
 * One-shot "the hero entrance has finished" signal, so other parts of the page
 * (the navbar) can start their own entrance right after it. Once fired, late
 * subscribers are called immediately.
 */

let done = false
const listeners = new Set<() => void>()

export function markHeroDone() {
  if (done) return
  done = true
  listeners.forEach((fn) => fn())
  listeners.clear()
}

/** Calls `fn` when the hero entrance ends (or right away if it already has). Returns an unsubscribe. */
export function onHeroDone(fn: () => void) {
  if (done) {
    fn()
    return () => {}
  }
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
