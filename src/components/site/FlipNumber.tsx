import { useState, useSyncExternalStore } from 'react'

/*
 * Split-flap ("flip board") number.
 *
 * Each digit is split at its middle. When it changes, the top half of the old
 * digit folds down (top flap) and the bottom half of the new digit swings
 * into place (bottom flap). Flaps are opaque with the card colour
 * (--flip-bg), so they hide what's behind them like a real flap.
 * Only digits that actually change flip. Reduced-motion: instant swap.
 */

const REDUCE = '(prefers-reduced-motion: reduce)'
function subscribe(cb: () => void) {
  const mq = window.matchMedia(REDUCE)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribe, () => window.matchMedia(REDUCE).matches, () => false)

const TOP = '[clip-path:inset(0_0_50%_0)]'
const BOTTOM = '[clip-path:inset(50%_0_0_0)]'

function FlipDigit({ digit }: { digit: string }) {
  const reduce = usePrefersReducedMotion()
  const [state, setState] = useState({ prev: digit, curr: digit, n: 0 })

  // Derive the flip from the prop change during render (no effect, no extra frame).
  if (digit !== state.curr) {
    setState({ prev: reduce ? digit : state.curr, curr: digit, n: state.n + 1 })
  }

  const flipping = state.prev !== state.curr
  return (
    <span className="relative inline-block [perspective:3em]">
      {/* sizing */}
      <span className="invisible">{state.curr}</span>
      {/* static halves: new top, old bottom (until the bottom flap lands) */}
      <span className={`absolute inset-0 ${TOP}`}>{state.curr}</span>
      <span className={`absolute inset-0 ${BOTTOM}`}>{state.prev}</span>
      {flipping && (
        <>
          <span key={`t${state.n}`} className={`flip-top absolute inset-0 bg-(--flip-bg) ${TOP}`}>
            {state.prev}
          </span>
          <span
            key={`b${state.n}`}
            className={`flip-bottom absolute inset-0 bg-(--flip-bg) ${BOTTOM}`}
            onAnimationEnd={() => setState((s) => ({ ...s, prev: s.curr }))}
          >
            {state.curr}
          </span>
        </>
      )}
    </span>
  )
}

export function FlipNumber({ value, className }: { value: string; className?: string }) {
  return (
    <span className={`relative flex leading-none tabular-nums ${className ?? ''}`} aria-hidden="true">
      {value.split('').map((d, i) => (
        <FlipDigit key={i} digit={d} />
      ))}
    </span>
  )
}
