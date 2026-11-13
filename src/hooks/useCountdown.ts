import { useEffect, useState } from 'react'

export type CountdownParts = { days: number; hours: number; minutes: number; seconds: number; done: boolean }

function partsUntil(target: number, now: number): CountdownParts {
  const diff = Math.max(0, target - now)
  const s = Math.floor(diff / 1000)
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: diff === 0,
  }
}

/**
 * Ticks once per second, aligned to the wall-clock second boundary,
 * and pauses while the tab is hidden.
 */
export function useCountdown(target: Date) {
  const t = target.getTime()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    let timer: number | undefined

    const tick = () => {
      const current = Date.now()
      setNow(current)
      if (current < t) timer = window.setTimeout(tick, 1000 - (current % 1000) + 5)
    }
    const onVisibility = () => {
      window.clearTimeout(timer)
      if (document.visibilityState === 'visible') tick()
    }

    tick()
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [t])

  return { ...partsUntil(t, now), now }
}
