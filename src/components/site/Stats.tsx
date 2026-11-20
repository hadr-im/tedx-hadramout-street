import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { HatchedBand } from './HatchedBand'
import { Container } from './primitives'

/** Kept local on purpose (src/data/site.ts is edited elsewhere). */
const STATS = [
  { value: 400, label: 'Participants' },
  { value: 10, label: 'Speakers' },
  { value: 100, label: 'Professionals' },
  { value: 15, label: 'Media partners' },
] as const

/**
 * Stats after the ticket: headline + the countdown's card design. The numbers count up
 * from 0 once when the band scrolls into view. The final value is what's in the
 * markup (no-JS / reduced motion show it as is), and screen readers get a
 * static sentence instead of the changing digits.
 */
export function Stats() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const els = gsap.utils.toArray<HTMLElement>('[data-count]')
        const counters = els.map((el) => ({ el, n: 0, end: Number(el.dataset.count) }))
        const render = (c: (typeof counters)[number]) => {
          c.el.textContent = String(Math.round(c.n))
        }
        counters.forEach(render)

        gsap.to(counters, {
          n: (_i: number, c: (typeof counters)[number]) => c.end,
          duration: 1.8,
          ease: 'power2.out',
          stagger: 0.12,
          onUpdate() {
            counters.forEach(render)
          },
          scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
        })

        // On revert (unmount / media change) put the final values back.
        return () => counters.forEach((c) => (c.el.textContent = String(c.end)))
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section
      ref={ref}
      id="stats"
      aria-labelledby="stats-title"
      className="relative isolate overflow-hidden border-t border-white/10 bg-ink py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines" aria-hidden="true" />

      <Container>
        <div className="relative">
          <HatchedBand />
          <p data-reveal className="font-mono text-base tracking-[0.18em] text-white/60 sm:text-lg">
            {'//BY THE NUMBERS'}
          </p>
        <h2 id="stats-title" className="display-lg mt-6 font-normal">
          <span data-reveal className="block text-white">
            The wave
          </span>
          <span data-reveal className="block text-ted">
            in numbers.
          </span>
        </h2>
        </div>

        {/* Same cards as the countdown: label on top, big figure below, first card inverted */}
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-7 border-t border-white/10 pt-10 pr-2 sm:mt-12 sm:pt-12 lg:grid-cols-4 lg:gap-6">
          {STATS.map((s, i) => {
            const inverted = i === 0
            return (
              <li
                key={s.label}
                data-reveal
                className={cn(
                  'flex min-h-[150px] min-w-0 flex-col justify-between gap-8 p-5 shadow-[8px_8px_0_0_#eb0028] sm:min-h-[200px] sm:p-7 lg:min-h-[240px] lg:p-8',
                  inverted ? 'bg-white text-ink' : 'border border-white/20 bg-black text-white',
                )}
              >
                <span className="sr-only">{`More than ${s.value} ${s.label.toLowerCase()}`}</span>
                <span
                  className={cn(
                    'font-mono text-xs tracking-[0.18em] uppercase sm:text-sm',
                    inverted ? 'text-ink/55' : 'text-white/60',
                  )}
                  aria-hidden="true"
                >
                  {s.label}
                </span>
                <span
                  className="flex items-start text-[clamp(3.1rem,7vw,7.5rem)] leading-none tracking-[-0.045em] tabular-nums"
                  aria-hidden="true"
                >
                  <span className="mr-[0.04em] text-ted">+</span>
                  {/* The invisible final value reserves the width, so counting never shifts the layout. */}
                  <span className="inline-grid">
                    <span className="invisible col-start-1 row-start-1">{s.value}</span>
                    <span data-count={s.value} className="col-start-1 row-start-1">
                      {s.value}
                    </span>
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
