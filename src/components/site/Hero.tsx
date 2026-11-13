import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { EVENT } from '@/data/site'
import { gsap, useGSAP } from '@/lib/gsap'
import { markHeroDone } from '@/lib/hero-signal'
import { Container, Sticker } from './primitives'

/*
 * Hero = painted wave artwork + "WAVE OF CHANGE." headline.
 *
 * Two compositions of the artwork (wide 16:9 and tall portrait) keep the red
 * space inside the white loop clear and centred, so the headline always sits
 * inside the loop. The rough "brushed" edge filter is on from the first frame,
 * so strokes look the same while they are being painted as when finished.
 *
 * Animation (skipped for prefers-reduced-motion):
 *   red canvas → strokes paint on → headline wiped on → swoosh → stickers & date card.
 */

type Stroke = { d: string; color: string; width: number }

const LANDSCAPE_STROKES: Stroke[] = [
  // white loop — opens to the right, frames the headline
  { d: 'M 1720 250 C 1450 150 1100 105 800 118 C 520 130 330 220 315 380 C 300 540 470 640 760 655 C 1050 670 1300 640 1720 760', color: '#ffffff', width: 100 },
  // black ribbon — over the top, round the right side, then low across the bottom
  { d: 'M -120 300 C 150 170 420 60 760 40 C 1100 20 1420 60 1500 200 C 1580 340 1500 520 1300 640 C 1100 760 600 860 -120 900', color: '#000', width: 92 },
  // second white stroke — as thick as the loop; in from the left edge, curling down off the bottom across the black ribbon
  { d: 'M -90 470 C 0 425 80 440 132 500 C 185 562 205 652 200 760 C 197 830 191 885 186 960', color: '#ffffff', width: 88 },
]

const PORTRAIT_STROKES: Stroke[] = [
  { d: 'M 470 200 C 360 150 200 140 110 180 C 20 220 -5 330 20 450 C 45 570 150 640 260 640 C 340 640 420 610 470 580', color: '#ffffff', width: 50 },
  { d: 'M -60 190 C 80 112 250 84 470 140', color: '#000', width: 46 },
  { d: 'M 470 520 C 380 640 220 730 -60 780', color: '#000', width: 46 },
]

function Artwork({ variant }: { variant: 'landscape' | 'portrait' }) {
  const isPortrait = variant === 'portrait'
  const strokes = isPortrait ? PORTRAIT_STROKES : LANDSCAPE_STROKES
  const [w, h] = isPortrait ? [400, 860] : [1600, 900]
  const filterId = `wave-rough-${variant}`

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid slice"
      className={`art-${variant} absolute inset-0 size-full ${
        isPortrait ? 'hidden [@media(max-aspect-ratio:4/5)]:block' : '[@media(max-aspect-ratio:4/5)]:hidden'
      }`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Rough, brushed edges — applied from the first frame. */}
        <filter id={filterId} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency={isPortrait ? 1.2 : 0.8} numOctaves="1" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={isPortrait ? 2.5 : 3.5} />
        </filter>
      </defs>
      <g fill="none" strokeLinecap="round" filter={`url(#${filterId})`}>
        {strokes.map((s) => (
          <path key={s.d} className="art-stroke" d={s.d} stroke={s.color} strokeWidth={s.width} />
        ))}
      </g>
    </svg>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const played = useRef(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          const visibleArt = root.current!.querySelector<SVGSVGElement>(
            window.matchMedia('(max-aspect-ratio: 4/5)').matches ? '.art-portrait' : '.art-landscape',
          )!
          const strokes = gsap.utils.toArray<SVGPathElement>('.art-stroke', visibleArt)
          const [loop, ...ribbons] = strokes

          // Round caps would show as dots at zero length: keep every stroke hidden
          // until its own brush touches the canvas.
          const allStrokes = gsap.utils.toArray<SVGPathElement>('.art-stroke')
          gsap.set(allStrokes, { autoAlpha: 0 })

          const t = gsap.timeline({ paused: true, defaults: { ease: 'sine.inOut' } })
          const paint = (el: Element, position: string | number, duration: number) =>
            t.set(el, { autoAlpha: 1 }, position).from(el, { drawSVG: 0, duration }, '<')

          // 1 · Paint — strokes overlap like one quick hand at work
          t.addLabel('paint', 0)
          paint(loop, 'paint', 1)
          ribbons.forEach((el, i) => paint(el, `paint+=${0.2 + i * 0.18}`, 0.9))
          // Strokes of the other composition (hidden by CSS) are simply shown,
          // so rotating a phone never reveals an empty canvas.
          t.set(allStrokes.filter((s) => !visibleArt.contains(s)), { autoAlpha: 1 }, 'paint')

          // 2 · Headline — each line wiped on like a brush pass (edges stay rough via the filter)
          t.addLabel('type', 'paint+=0.8')
            .fromTo(
              '.hero-line',
              { clipPath: 'inset(-20% 100% -20% -6%)', x: -14 },
              { clipPath: 'inset(-20% 0% -20% -6%)', x: 0, duration: 0.55, stagger: 0.16, ease: 'power2.inOut', clearProps: 'clipPath' },
              'type',
            )
            .from('.hero-tag', { autoAlpha: 0, x: 16, duration: 0.5, ease: 'power3.out' }, 'type+=0.55')

            // 3 · Stickers slap on, date card rises
            .addLabel('cards', 'paint+=1')
            .from('.hero-sticker', { autoAlpha: 0, scale: 1.3, rotation: '+=8', duration: 0.4, ease: 'back.out(2.2)', stagger: 0.08 }, 'cards')
            .from('.hero-card', { autoAlpha: 0, y: 32, duration: 0.55, ease: 'power3.out' }, 'cards+=0.12')

          // Let the navbar know it can make its entrance.
          t.eventCallback('onComplete', markHeroDone)

          tl.current = t
          if (played.current) t.progress(1)
          else if (ready) {
            played.current = true
            t.play()
          }

          return () => {
            tl.current = null
          }
        },
        root,
      )
      // No hero entrance for reduced motion: the navbar can show straight away.
      mm.add('(prefers-reduced-motion: reduce)', markHeroDone)

      return () => mm.revert()
    },
    { scope: root },
  )

  // Start painting once the intro overlay reveals the page.
  useEffect(() => {
    if (!ready || played.current || !tl.current) return
    played.current = true
    tl.current.play()
  }, [ready])

  return (
    <section
      id="top"
      ref={root}
      className="relative isolate h-svh min-h-[600px] overflow-hidden bg-ted"
      aria-labelledby="hero-title"
    >
      <Artwork variant="landscape" />
      <Artwork variant="portrait" />

      {/* Same brushed-edge texture as the strokes, for the type. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <filter id="hero-rough-type" x="-5%" y="-15%" width="110%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="1" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.5" />
        </filter>
      </svg>

      {/* Headline — centred inside the white loop */}
      <div className="absolute inset-x-0 top-[47%] -translate-y-1/2 sm:top-[44%]">
        <Container className="text-center">
          <div className="relative mx-auto w-fit">
            <h1
              id="hero-title"
              className="text-[clamp(3.6rem,10.5vw,10rem)] leading-[0.86] font-bold tracking-[-0.05em] uppercase [filter:url(#hero-rough-type)] [@media(max-aspect-ratio:4/5)]:text-[min(17vw,5.5rem)]"
            >
              <span className="hero-line block text-white">Wave of</span>
              <span className="hero-line block text-ink">Change.</span>
            </h1>
            {/* Signature line — echoes the section labels and the logo lockup */}
            <p className="hero-tag mt-2.5 text-right font-wordmark text-base leading-none font-light tracking-[-0.01em] whitespace-nowrap text-white sm:mt-3.5 sm:text-2xl">
              By Hadramout Street
            </p>
          </div>
        </Container>
      </div>

      <Sticker
        className="hero-sticker absolute top-[calc(var(--header-h)+1.25rem)] left-[4%] gap-3 px-5 py-3 text-xs sm:px-6 sm:py-3.5 sm:text-sm"
        rotate={-4}
      >
        Big ideas incoming <ArrowUpRight className="size-4" />
      </Sticker>

      <p
        className="hero-sticker absolute right-[4%] bottom-[29%] border-2 border-ink bg-white px-4 py-2 text-[clamp(1rem,2.2vw,1.5rem)] tracking-[-0.02em] text-ink shadow-[5px_5px_0_0_#000] [@media(max-aspect-ratio:4/5)_and_(max-height:720px)]:hidden [@media(min-aspect-ratio:801/1000)]:top-[24%] [@media(min-aspect-ratio:801/1000)]:right-[5%] [@media(min-aspect-ratio:801/1000)]:bottom-auto"
        style={{ rotate: '6deg' }}
        aria-hidden="true"
      >
        Shift happens.
      </p>

      <div className="hero-card absolute right-[5%] bottom-[4%] left-[5%] bg-black p-5 shadow-[9px_9px_0_0_#ffffff] sm:bottom-[7%] sm:left-auto sm:w-[min(320px,40%)] sm:p-7">
        <p className="label-mono text-xs text-ted sm:text-sm">Save the date</p>
        <p className="mt-3 text-[clamp(1.9rem,4vw,2.4rem)] leading-none tracking-[-0.02em] text-white sm:mt-4">{EVENT.dateSpaced}</p>
      </div>
    </section>
  )
}

/**
 * Clean, bold white slashes leaning toward the CTA; on hover they slide toward it.
 * The strip's end is cut at the same angle as the slashes.
 */
function Slashes() {
  return (
    <span
      className="relative ml-auto hidden w-[28%] shrink-0 overflow-hidden [clip-path:polygon(3.75rem_0,100%_0,calc(100%-3.75rem)_100%,0_100%)] sm:block"
      aria-hidden="true"
    >
      <svg className="absolute inset-y-0 -left-16 h-full w-[calc(100%+4rem)] transition-transform duration-700 ease-out motion-safe:group-hover:translate-x-[56px]">
        <defs>
          <pattern id="band-slash" width="56" height="100" patternUnits="userSpaceOnUse" patternTransform="skewX(-32)">
            <rect width="9" height="100" fill="#ffffff" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#band-slash)" />
      </svg>
    </span>
  )
}

/** Red "Don't miss the wave" band under the hero. */
export function WaveBand() {
  return (
    <a href="#countdown" className="group block border-t-2 border-black/30 bg-ted text-white">
      <Container className="flex items-stretch gap-8">
        <Slashes />
        <span className="flex flex-1 items-center justify-between gap-3 py-7 text-[clamp(1.15rem,2.6vw,1.6rem)] tracking-[-0.02em] uppercase sm:flex-none sm:py-8">
          Don&apos;t miss the wave
          <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </Container>
    </a>
  )
}
