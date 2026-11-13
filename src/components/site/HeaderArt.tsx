import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

/*
 * Three strands braided along one sweeping curve: they pour in from the top of
 * the section at different points, cross through each other on the way down,
 * and flow out to the right edge. Painted in once, then still.
 *
 * viewBox 0 0 400 360 — y 0 is the section's top edge, x 400 the viewport's right edge.
 */

type Pt = [number, number]

/** The shared path all strands follow (cubic Bézier). */
const SPINE: [Pt, Pt, Pt, Pt] = [
  [120, -10],
  [110, 200],
  [215, 310],
  [420, 286],
]

const bez = (t: number, a: number, b: number, c: number, d: number) =>
  (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d
const dBez = (t: number, a: number, b: number, c: number, d: number) =>
  3 * (1 - t) ** 2 * (b - a) + 6 * (1 - t) * t * (c - b) + 3 * t ** 2 * (d - c)

/** Strand = spine + a sine offset along the spine's normal. */
function strandPoints(phase: number, samples = 48): Pt[] {
  const [p0, p1, p2, p3] = SPINE
  const pts: Pt[] = []
  for (let i = 0; i <= samples; i++) {
    const t = i / samples
    const x = bez(t, p0[0], p1[0], p2[0], p3[0])
    const y = bez(t, p0[1], p1[1], p2[1], p3[1])
    const dx = dBez(t, p0[0], p1[0], p2[0], p3[0])
    const dy = dBez(t, p0[1], p1[1], p2[1], p3[1])
    const len = Math.hypot(dx, dy) || 1
    const [nx, ny] = [-dy / len, dx / len]
    const amp = 30 * (0.6 + 0.4 * Math.sin(Math.PI * t)) // a little wider mid-way
    const off = amp * Math.sin(2 * Math.PI * 1.3 * t + phase)
    pts.push([x + nx * off, y + ny * off])
  }
  return pts
}

/** Catmull-Rom → cubic Béziers, for a perfectly smooth line through the samples. */
function smoothPath(pts: Pt[]) {
  const f = (n: number) => n.toFixed(2)
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`
  }
  return d
}

const STRANDS = [
  { color: '#dc0029', width: 4, d: smoothPath(strandPoints(0)) },
  { color: '#f3efe6', width: 3, d: smoothPath(strandPoints((2 * Math.PI) / 3)) },
  { color: '#dc0029', width: 4, d: smoothPath(strandPoints((4 * Math.PI) / 3)) },
  { color: '#f3efe6', width: 3, d: smoothPath(strandPoints((5 * Math.PI) / 3)) },
]

export function WeavingLines({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          el.querySelectorAll('path'),
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            duration: 2.4,
            ease: 'power2.inOut',
            stagger: 0.2,
            // Stretched SVG + non-scaling stroke: measured lengths are approximate,
            // so drop the dash styles once drawn — the full line always shows.
            clearProps: 'strokeDasharray,strokeDashoffset',
            scrollTrigger: { trigger: el.closest('section') ?? el, start: 'top 70%', once: true },
          },
        )
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <svg
      ref={ref}
      viewBox="0 0 400 360"
      preserveAspectRatio="none"
      className={cn('overflow-visible', className)}
      aria-hidden="true"
      focusable="false"
    >
      {STRANDS.map((s) => (
        <path
          key={s.d}
          d={s.d}
          fill="none"
          stroke={s.color}
          strokeWidth={s.width}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}
