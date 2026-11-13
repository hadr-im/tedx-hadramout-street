import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { Sticker, TedxX } from './primitives'

type IntroProps = {
  /** Fired when the screen is fully red — the hero (a red canvas) starts painting underneath. */
  onReveal: () => void
  /** Fired when the overlay is fully gone and can be unmounted. */
  onDone: () => void
}

const WORDS = [
  { text: 'Ideas.', className: 'text-white' },
  { text: 'Voices.', className: 'text-ted' },
  { text: 'Change.', className: 'text-white' },
]

/** Radius (in the X's 100-unit viewBox) of the circle that's solid red where the two strokes cross. */
const X_CORE_RADIUS = 13.5

/*
 * Intro — "dive into the X".
 *   1 · A loading counter; three words slam in, one after another.
 *   2 · The TEDx X paints on (two heavy strokes, white shadow); a sticker slaps on.
 *   3 · The camera dives into the X: its red core grows until it fills the
 *       screen — the same red as the hero canvas, so the hand-off is seamless.
 */
export function Intro({ onReveal, onDone }: IntroProps) {
  const root = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)

  useGSAP(
    () => {
      const html = document.documentElement
      html.style.overflow = 'hidden'

      /** Scale at which the X's solid red core covers the whole viewport. */
      const coverScale = () => {
        const x = root.current!.querySelector<HTMLElement>('.intro-x')!
        const unit = x.getBoundingClientRect().width / 100
        const halfDiagonal = Math.hypot(window.innerWidth, window.innerHeight) / 2
        return (halfDiagonal / (X_CORE_RADIUS * unit)) * 1.15
      }

      const count = { v: 0 }
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: onDone })

      // 1 · Frame + words
      const WORDS_AT = 0.3
      const WORD_BEAT = 0.36
      tl.from('.intro-grid', { autoAlpha: 0, duration: 0.6, ease: 'none' }, 0)
        .from('.intro-meta', { autoAlpha: 0, y: 8, duration: 0.5, stagger: 0.06 }, 0.1)

      // Each word wipes on, holds for a beat, then hard-cuts to the next.
      gsap.utils.toArray<HTMLElement>('.intro-word').forEach((word, i) => {
        const at = WORDS_AT + i * WORD_BEAT
        tl.fromTo(
          word,
          { autoAlpha: 1, clipPath: 'inset(-20% 100% -20% 0%)', x: -24 },
          { clipPath: 'inset(-20% 0% -20% 0%)', x: 0, duration: 0.24, ease: 'power2.out' },
          at,
        ).set(word, { autoAlpha: 0 }, at + WORD_BEAT)
      })

      // 2 · The X paints on, sticker slaps on
      tl.addLabel('x', WORDS_AT + WORDS.length * WORD_BEAT + 0.05)
        .set('.intro-x', { autoAlpha: 1 }, 'x')
        .fromTo('.intro-x .tedx-x-1', { drawSVG: 0 }, { drawSVG: '100%', duration: 0.32, ease: 'power2.inOut' }, 'x')
        .fromTo('.intro-x .tedx-x-2', { drawSVG: 0 }, { drawSVG: '100%', duration: 0.32, ease: 'power2.inOut' }, '>-0.04')
        .from('.intro-sticker', { autoAlpha: 0, scale: 1.4, rotation: '+=10', duration: 0.38, ease: 'back.out(2.2)' }, '>-0.02')

        // 3 · Dive in
        .addLabel('exit', '+=0.4')
        .to('.intro-meta, .intro-sticker', { autoAlpha: 0, duration: 0.25, ease: 'power1.out' }, 'exit')
        .to('.intro-x', { scale: coverScale, duration: 0.75, ease: 'power4.in' }, 'exit')
        .call(onReveal, undefined, '>')
        .to(root.current, { autoAlpha: 0, duration: 0.35, ease: 'power1.out' }, '>')

      // Loading counter runs until the dive
      tl.to(
        count,
        {
          v: 100,
          duration: tl.labels.exit,
          ease: 'power1.inOut',
          onUpdate: () => {
            if (counter.current) counter.current.textContent = String(Math.round(count.v)).padStart(3, '0')
          },
        },
        0,
      )

      return () => {
        html.style.overflow = ''
      }
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      className="fixed inset-0 z-100 overflow-hidden bg-ink"
      role="dialog"
      aria-modal="true"
      aria-label="TEDx Hadramout Street intro"
    >
      <div className="intro-grid pointer-events-none absolute inset-0 grid-lines" aria-hidden="true" />

      {/* Loading counter */}
      <div className="absolute inset-0 p-5 font-mono text-[0.6875rem] tracking-[0.2em] text-white/60 uppercase sm:p-8 sm:text-xs">
        <p className="intro-meta absolute bottom-5 left-5 sm:bottom-8 sm:left-8">
          Loading <span ref={counter} className="text-white tabular-nums">000</span>%
        </p>
      </div>

      {/* Words */}
      <div className="absolute inset-0 grid place-items-center px-5" aria-hidden="true">
        {WORDS.map((w) => (
          <p
            key={w.text}
            className={`intro-word invisible col-start-1 row-start-1 text-[clamp(3.5rem,15vw,13rem)] leading-none font-bold tracking-[-0.05em] uppercase ${w.className}`}
          >
            {w.text}
          </p>
        ))}
      </div>

      {/* The X + sticker */}
      <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
        <div className="relative">
          <TedxX shadow="#ffffff" className="intro-x invisible block w-[56vmin] max-w-[440px] will-change-transform" />
          <div className="intro-sticker absolute -right-6 -bottom-5 sm:-right-16 sm:-bottom-6">
            <Sticker rotate={-6} className="px-4 py-2.5 text-[0.6875rem] shadow-[5px_5px_0_0_#eb0028] sm:px-5 sm:py-3 sm:text-sm">
              Catch the wave
            </Sticker>
          </div>
        </div>
      </div>
    </div>
  )
}
