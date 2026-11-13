import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

/** Tile of the diagonal-line pattern (px). Lines run corner to corner, so the angle is atan(H / W) ≈ 30°. */
const HATCH_W = 38
/** Tile height (px) — the drift loops by exactly this. */
const HATCH = 22
/** Seamless tile: the main diagonal plus its two neighbours so the corners join cleanly. */
const HATCH_TILE = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='${HATCH_W}' height='${HATCH}'><path d='M${-HATCH_W} ${2 * HATCH}L${2 * HATCH_W} ${-HATCH}M0 ${2 * HATCH}L${3 * HATCH_W} ${-HATCH}M${-2 * HATCH_W} ${2 * HATCH}L${HATCH_W} ${-HATCH}' stroke='#dc0029' stroke-width='2'/></svg>`,
)}")`

/**
 * Vertical band of thin diagonal red lines, from the top of the section down to
 * the divider under the headline (place it inside a `relative` headline wrapper).
 * Drawn top → bottom once when its section enters; the lines drift downward
 * while the section is on screen.
 */
export function HatchedBand({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const section = el.closest('section') ?? el
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 2.2,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: section, start: 'top 70%', once: true },
          },
        )

        const drift = gsap.fromTo(
          el,
          { backgroundPosition: '0px 0px' },
          { backgroundPosition: `0px ${HATCH}px`, duration: 1.4, ease: 'none', repeat: -1, paused: true },
        )
        ScrollTrigger.create({
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? drift.play() : drift.pause()),
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <span
      ref={ref}
      className={cn('absolute -top-24 right-[12%] -bottom-10 hidden w-16 sm:-top-32 sm:block lg:w-20', className)}
      style={{ backgroundImage: HATCH_TILE, backgroundSize: `${HATCH_W}px ${HATCH}px` }}
      aria-hidden="true"
    />
  )
}
