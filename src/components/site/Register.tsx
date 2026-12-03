import { ArrowRight } from 'lucide-react'
import { useId, useRef } from 'react'
import { Link } from 'react-router'
import { AGENDA, EVENT, EVENT_DATE } from '@/data/site'
import { gsap, useGSAP } from '@/lib/gsap'
import { HatchedBand } from './HatchedBand'
import { Container, Logo, SplitHeadline } from './primitives'

const allItems = AGENDA.flatMap((p) => p.items)
const DOORS = allItems[0].time.split(' – ')[0]
const ENDS = allItems[allItems.length - 1].time.split(' – ').at(-1) ?? ''
const TALKS = String(EVENT.talks).padStart(2, '0')
const WEEKDAY = EVENT_DATE.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'Africa/Tunis' })

const TICKET_NO = '0001'
const TICKET_CODE = `TEDX-HS-${EVENT.year}-${EVENT.dateLabel.slice(0, 5).replace('.', '')}`

const DETAILS = [
  { label: 'Date', value: `${WEEKDAY} ${EVENT.dateLabel}` },
  { label: 'Doors', value: DOORS },
  { label: 'Ends', value: ENDS },
  { label: 'Where', value: EVENT.city },
  { label: 'Talks', value: TALKS },
  { label: 'Price', value: EVENT.ticketPrice },
]

/** Decorative barcode, generated deterministically from the ticket code. */
function Barcode({ value, className }: { value: string; className?: string }) {
  const bars: { x: number; w: number }[] = []
  let x = 0
  for (const ch of value) {
    const c = ch.charCodeAt(0)
    for (let b = 0; b < 3; b++) {
      const w = ((c >> b) & 3) + 1
      bars.push({ x, w })
      x += w + ((c >> (b + 2)) & 1) + 1
    }
  }
  return (
    <svg viewBox={`0 0 ${x} 40`} preserveAspectRatio="none" className={className} aria-hidden="true" focusable="false">
      {bars.map((bar) => (
        <rect key={bar.x} x={bar.x} width={bar.w} height="40" fill="currentColor" />
      ))}
    </svg>
  )
}

/**
 * Red rubber stamp: event name round a double ring, the TEDx "x" in the
 * middle, with rough edges and patchy ink.
 */
function Stamp({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const r = 56
  return (
    <svg viewBox="20 20 160 160" className={className} aria-hidden="true" focusable="false">
      <defs>
        <path id={`ring-${uid}`} d={`M 100 100 m -${r} 0 a ${r} ${r} 0 1 1 ${2 * r} 0 a ${r} ${r} 0 1 1 -${2 * r} 0`} />
        <filter id={`ink-${uid}`} x="-5%" y="-5%" width="110%" height="110%">
          {/* gentle wobble of the rubber, not jagged noise */}
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="2" xChannelSelector="R" yChannelSelector="G" result="shape" />
          {/* fine pinholes where the ink didn't take */}
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="9" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -5 3.6" result="pins" />
          {/* a few lighter patches from uneven pressure */}
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="21" result="wash" />
          <feColorMatrix in="wash" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.05" result="fade" />
          <feComposite in="pins" in2="fade" operator="in" result="mask" />
          <feComposite in="shape" in2="mask" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#ink-${uid})`} className="fill-current stroke-current">
        <circle cx="100" cy="100" r="77" fill="none" strokeWidth="4.5" />
        <circle cx="100" cy="100" r="70" fill="none" strokeWidth="1.6" />
        <circle cx="100" cy="100" r="42" fill="none" strokeWidth="1.6" />
        <text className="font-mono uppercase" fontSize="15" strokeWidth="0.45" stroke="currentColor">
          <textPath href={`#ring-${uid}`} textLength={2 * Math.PI * r - 4} lengthAdjust="spacing">
            {'TEDx•Hadramout•Street•Event•'}
          </textPath>
        </text>
        <text x="100" y="121" textAnchor="middle" className="font-logo font-black" fontSize="64" stroke="none">
          x
        </text>
      </g>
    </svg>
  )
}

/** Half-circle cut-outs where the perforation meets the edges, in the section's background colour. */
function Notch({ className }: { className: string }) {
  return <span className={`absolute z-10 size-8 rounded-full bg-ink ${className}`} aria-hidden="true" />
}

/**
 * Ragged paper-fibre edge (repeating tile) for the tear. `side` is the side of
 * the paper it hangs off. Hidden under the other half until the ticket tears.
 */
function jagTile(side: 'left' | 'right', seed: number) {
  const W = 8
  const H = 120
  let s = seed
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280
  const xAt = (depth: number) => (side === 'right' ? depth : W - depth)
  let d = `M${xAt(0)} 0 L${xAt(3)} 0`
  for (let y = 3; y < H; y += 3) d += ` L${xAt(1 + rand() * 6).toFixed(1)} ${y}`
  d += ` L${xAt(3)} ${H} L${xAt(0)} ${H} Z`
  return `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}'><path d='${d}' fill='#ffffff'/></svg>`,
  )}")`
}
const JAG_RIGHT = jagTile('right', 7)
const JAG_LEFT = jagTile('left', 29)

export function Register() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Entrance (once): the ticket drops into place.
      mm.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          gsap.from('.register-ticket', {
            y: 60,
            rotation: -2.5,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.register-ticket', start: 'top 85%', once: true },
          })
        },
        root,
      )

      // Tear on CTA hover / focus (tablet and up). The torn part carries the
      // button away from the cursor, so the hover zone is the button's resting
      // spot plus where it currently is — no flicker loop.
      mm.add(
        '(min-width: 48rem) and (prefers-reduced-motion: no-preference)',
        () => {
          const slot = root.current?.querySelector<HTMLElement>('.ticket-slot')
          const main = slot?.querySelector<HTMLElement>('.ticket-main')
          const shadow = slot?.querySelector<HTMLElement>('.ticket-main-shadow')
          const cta = slot?.querySelector<HTMLElement>('.ticket-tear')
          if (!slot || !main || !shadow || !cta) return

          gsap.set(main, { transformOrigin: '100% 100%' })
          gsap.set(shadow, { x: 10, y: 10 })
          let torn = false

          /** The button's untransformed rect (offsets ignore transforms). */
          const restRect = () => {
            const s = slot.getBoundingClientRect()
            let x = 0
            let y = 0
            for (let el: HTMLElement | null = cta; el && el !== slot; el = el.offsetParent as HTMLElement | null) {
              x += el.offsetLeft
              y += el.offsetTop
            }
            return { left: s.left + x, top: s.top + y, right: s.left + x + cta.offsetWidth, bottom: s.top + y + cta.offsetHeight }
          }

          const tear = () => {
            if (torn) return
            torn = true
            gsap.to(main, { x: -14, y: 4, rotation: -3, duration: 0.6, ease: 'power3.out', overwrite: 'auto' })
            gsap.to(shadow, { x: 0, y: 0, autoAlpha: 0, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })
          }
          const mend = () => {
            if (!torn) return
            torn = false
            gsap.to(main, { x: 0, y: 0, rotation: 0, duration: 1, ease: 'elastic.out(1, 0.6)', overwrite: 'auto' })
            gsap.to(shadow, { x: 10, y: 10, autoAlpha: 1, duration: 0.5, delay: 0.15, ease: 'power3.out', overwrite: 'auto' })
          }

          const onMove = (e: PointerEvent) => {
            if (!torn || document.activeElement === cta) return
            const a = restRect()
            const b = cta.getBoundingClientRect()
            const pad = 6
            const inside =
              e.clientX >= Math.min(a.left, b.left) - pad &&
              e.clientX <= Math.max(a.right, b.right) + pad &&
              e.clientY >= Math.min(a.top, b.top) - pad &&
              e.clientY <= Math.max(a.bottom, b.bottom) + pad
            if (!inside) mend()
          }
          const onLeaveWindow = () => document.activeElement !== cta && mend()

          cta.addEventListener('pointerenter', tear)
          cta.addEventListener('focus', tear)
          cta.addEventListener('blur', mend)
          window.addEventListener('pointermove', onMove, { passive: true })
          document.documentElement.addEventListener('pointerleave', onLeaveWindow)
          return () => {
            cta.removeEventListener('pointerenter', tear)
            cta.removeEventListener('focus', tear)
            cta.removeEventListener('blur', mend)
            window.removeEventListener('pointermove', onMove)
            document.documentElement.removeEventListener('pointerleave', onLeaveWindow)
          }
        },
        root,
      )
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} id="register" className="relative isolate overflow-hidden border-t border-white/10 bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines" aria-hidden="true" />

      <Container>
        <div className="relative">
          <HatchedBand />
          <p data-reveal className="font-mono text-base tracking-[0.18em] text-white/60 sm:text-lg">{'//BE IN THE ROOM'}</p>
          <SplitHeadline first="Catch the" second="next wave." className="mt-6" firstClassName="text-white" />
        </div>

        <div className="mt-10 border-t border-white/10 pt-12 pr-2.5 pb-2.5 sm:pt-14">
          {/* ── Ticket: main part + stub, joined along a perforation ── */}
          <div className="register-ticket grid text-ink md:grid-cols-[1fr_minmax(320px,34%)]">
            {/* Main part — tears away from the stub while the CTA is hovered */}
            <div className="ticket-slot relative">
              <div className="ticket-main relative h-full will-change-transform">
                <span className="ticket-main-shadow absolute inset-0 bg-ted" aria-hidden="true" />
                <span
                  className="absolute inset-y-0 left-full hidden w-2 md:block"
                  style={{ backgroundImage: JAG_RIGHT }}
                  aria-hidden="true"
                />
                <div className="relative flex h-full flex-col gap-7 overflow-hidden bg-white p-7 sm:p-9 lg:p-11">
                  {/* Stamp, slapped on near the corner — partly off the paper */}
                  <Stamp className="absolute hidden -rotate-[14deg] text-ted mix-blend-multiply sm:-top-7 sm:right-3 sm:block sm:w-40 md:hidden lg:-top-10 lg:block lg:right-6 lg:w-52" />
                  <Logo size="md" tone="light" className="self-start" />
                  <div>
                    <h3 className="text-[clamp(2rem,4vw,3.75rem)] leading-[0.94] tracking-[-0.035em] uppercase">
                      Reserve
                      <br />
                      your seat.
                    </h3>
                    <p className="mt-4 max-w-[72ch] text-[clamp(0.95rem,1vw,1.0625rem)] leading-[1.7] text-ink/70">
                      A full day of talks, partner keynotes and open Q&amp;A across three topics: AI, the power of
                      influence, and ideas made in Tunisia for the world. Seats are limited and confirmed first come,
                      first served.
                    </p>
                  </div>
                  <Link
                    to="/register"
                    className="ticket-tear inline-flex h-13 items-center gap-3 self-start bg-ink px-6 font-mono text-xs tracking-[0.18em] text-white uppercase shadow-[5px_5px_0_0_#eb0028] sm:px-7 sm:text-sm"
                  >
                    Get your ticket <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* ── Stub ── */}
            <div className="relative flex flex-col bg-white p-7 pt-9 shadow-[10px_10px_0_0_#eb0028] sm:p-9 sm:pt-11 md:pt-9 md:pl-11 lg:py-11 lg:pr-10 lg:pl-12">
              {/* Perforation: thick red dashes (horizontal when stacked, vertical side by side) */}
              <span
                className="absolute inset-x-0 top-0 h-1 bg-[repeating-linear-gradient(to_right,#eb0028_0_12px,transparent_12px_22px)] md:inset-x-auto md:inset-y-0 md:left-0 md:h-auto md:w-1 md:bg-[repeating-linear-gradient(to_bottom,#eb0028_0_12px,transparent_12px_22px)]"
                aria-hidden="true"
              />
              <span
                className="absolute inset-y-0 right-full hidden w-2 md:block"
                style={{ backgroundImage: JAG_LEFT }}
                aria-hidden="true"
              />
              {/* Side by side: notches at the top and bottom of the vertical perforation */}
              <Notch className="hidden -top-4 -left-3.5 md:block" />
              <Notch className="hidden -bottom-4 -left-3.5 md:block" />
              {/* Stacked (phones): notches at both ends of the horizontal perforation */}
              <Notch className="-top-3.5 -left-4 md:hidden" />
              <Notch className="-top-3.5 -right-4 md:hidden" />

              {/* Ticket number */}
              <div className="flex items-end justify-between gap-4 border-b-2 border-ink pb-4">
                <span className="pb-1 font-mono text-xs tracking-[0.18em] text-ink/55 uppercase">Ticket</span>
                <span className="flex items-start gap-1.5 leading-none">
                  <span className="mt-1 font-mono text-sm text-ted">Nº</span>
                  <span className="text-[clamp(2.75rem,4vw,4rem)] tracking-[-0.045em] tabular-nums">{TICKET_NO}</span>
                </span>
              </div>

              {/* Receipt-style rows: label · dotted leader · value */}
              <dl>
                {DETAILS.map((row) => (
                  <div key={row.label} className="flex items-baseline gap-3 border-b border-dashed border-ink/25 py-2.5">
                    <dt className="font-mono text-xs tracking-[0.18em] text-ink/55 uppercase">{row.label}</dt>
                    <span className="flex-1 border-b border-dotted border-ink/30" aria-hidden="true" />
                    <dd className="text-[clamp(1rem,1.2vw,1.25rem)] leading-none tracking-[-0.01em] uppercase tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-auto pt-7">
                <Barcode value={TICKET_CODE} className="h-16 w-full lg:h-20" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
