import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { SPEAKER_GROUPS, SPEAKERS, TOPICS } from '@/data/site'
import { gsap, useGSAP } from '@/lib/gsap'
import { numberWord } from '@/lib/number-words'
import { cn } from '@/lib/utils'
import { Container, SplitHeadline, TedxX } from './primitives'

/*
 * Every card is a black "stage". The speaker is a transparent cut-out, shown in
 * black & white, with a red copy of their own silhouette set slightly to the right
 * behind them. The card itself keeps the site's hard offset shadow.
 */
type Look = {
  /** Static class strings (Tailwind needs them literal): offset shadow + caption accent. */
  shadow: string
  accent: string
}

const TOPIC_LOOKS: Record<'ai' | 'influence' | 'tunisia', Look> = {
  ai: { shadow: 'shadow-[6px_6px_0_0_#eb0028] hover:shadow-[10px_10px_0_0_#eb0028]', accent: 'text-ted' },
  influence: { shadow: 'shadow-[6px_6px_0_0_#eb0028] hover:shadow-[10px_10px_0_0_#eb0028]', accent: 'text-ted' },
  tunisia: { shadow: 'shadow-[6px_6px_0_0_#eb0028] hover:shadow-[10px_10px_0_0_#eb0028]', accent: 'text-ted' },
}

/** Speakers (with no topic yet) and moderators use the same card. */
const DEFAULT_LOOK: Look = TOPIC_LOOKS.ai

/** One person card — used for speakers and moderators alike. */
function PersonCard({
  name,
  role,
  photo,
  photoFit = 'contain',
  photoZoom = 1,
  look,
}: {
  name: string
  role: string
  photo?: string
  /** 'cover': the photo spans most of the card's width from near the top (for photos cut at the sides). */
  photoFit?: 'contain' | 'cover'
  /** Enlarge the photo: its top stays put and the extra height runs off the bottom. */
  photoZoom?: number
  look: Look
}) {
  const mask = photo
    ? {
        WebkitMaskImage: `url("${photo}")`,
        maskImage: `url("${photo}")`,
        WebkitMaskSize: '100% 100%',
        maskSize: '100% 100%',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
      }
    : undefined
  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden border-2 border-ink bg-ink transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1',
        look.shadow,
      )}
    >
      {/* Fixed photo shape, so every photo is the same size whatever the caption length */}
      <div className="relative aspect-square overflow-hidden sm:aspect-[4/3]">
        {photo ? (
          // The figure is sized by the photo (w-max: never squeezed to the card for wide photos),
          // so the red silhouette, stretched to the figure, lines up with the person exactly.
          <div
            className={cn(
              'absolute transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]',
              photoFit === 'cover'
                ? 'inset-x-[10%] top-[8%] [transform-origin:50%_0%]'
                : 'left-1/2 w-max -translate-x-1/2 [transform-origin:50%_100%]',
            )}
            // contain: 92% of the area tall, top at 8%; zoom grows it downwards past the bottom edge.
            style={photoFit === 'cover' ? undefined : { height: `${92 * photoZoom}%`, bottom: `${92 - 92 * photoZoom}%` }}
          >
            <div
              className="absolute inset-0 bg-ted transition-transform duration-500 ease-out-expo translate-x-[5%] group-hover:translate-x-[7%]"
              style={mask}
              aria-hidden="true"
            />
            <img
              src={photo}
              alt={name}
              loading="lazy"
              decoding="async"
              className={cn(
                'relative block max-w-none contrast-[1.08] grayscale',
                photoFit === 'cover' ? 'h-auto w-full' : 'h-full w-auto',
              )}
            />
          </div>
        ) : (
          <p className="absolute inset-0 grid place-items-center font-mono text-[0.625rem] tracking-[0.2em] text-white/30 uppercase sm:text-xs">
            Photo soon
          </p>
        )}
      </div>
      <div className="relative flex-1 border-t-2 border-white/10 bg-ink px-4 py-3.5 font-mono tracking-[0.12em] uppercase sm:px-5">
        <p className="text-xs leading-snug text-white sm:text-sm lg:text-base">{name}</p>
        {role && <p className={cn('mt-1.5 text-[0.6875rem] leading-snug sm:text-xs lg:text-[0.8125rem]', look.accent)}>{role}</p>}
      </div>
    </article>
  )
}

/** The three topics, in TOPICS order, each with its speakers and look. */
const STAGES = SPEAKER_GROUPS.filter((g) => g.key !== 'moderators').map((g, i) => ({
  ...g,
  title: TOPICS[i].title,
  look: TOPIC_LOOKS[g.key as keyof typeof TOPIC_LOOKS],
  speakers: SPEAKERS.filter((s) => s.group === g.key),
}))
const MODERATORS = SPEAKERS.filter((s) => s.group === 'moderators')
const ALL_SPEAKERS = SPEAKERS.filter((s) => s.group !== 'moderators')
const SPEAKER_COUNT = ALL_SPEAKERS.length
/** The topic switcher needs every speaker to have a topic; until then, one grid of everyone. */
const BY_TOPIC = ALL_SPEAKERS.every((s) => s.group)

export function Speakers() {
  const root = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(0)
  const direction = useRef(1)
  const busy = useRef(false)
  const goRef = useRef<(delta: number) => void>(() => {})
  const stage = STAGES[index]

  // X draw-in (once).
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          gsap
            .timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } })
            .fromTo('.tedx-x-1', { drawSVG: 0 }, { drawSVG: '100%', duration: 0.6, ease: 'power2.inOut' })
            .fromTo('.tedx-x-2', { drawSVG: 0 }, { drawSVG: '100%', duration: 0.6, ease: 'power2.inOut' }, '>-0.05')
        },
        root,
      )
      return () => mm.revert()
    },
    { scope: root },
  )

  // Topic switching. Runs on every topic change: rebuilds the click handler for
  // the current topic, then plays the entrance for the new one.
  useGSAP(
    (_ctx, contextSafe) => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      // Current topic out (title lifts, cards slide away), then switch.
      goRef.current = contextSafe!((delta: number) => {
        if (busy.current) return
        const next = (index + delta + STAGES.length) % STAGES.length
        direction.current = delta
        if (reduce) {
          setIndex(next)
          return
        }
        busy.current = true
        gsap
          .timeline({ onComplete: () => setIndex(next) })
          .to('.stage-title', { yPercent: -30, autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, 0)
          .to('.stage-card', { x: -36 * delta, autoAlpha: 0, duration: 0.25, ease: 'power2.in', stagger: 0.03 }, 0)
      })

      // New topic in: title rises, cards slide in one after another.
      if (reduce || !busy.current) return // first render: no entrance
      gsap
        .timeline({ onComplete: () => void (busy.current = false) })
        .fromTo('.stage-title', { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: 'power3.out' }, 0)
        .fromTo(
          '.stage-card',
          { x: 48 * direction.current, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.out', stagger: 0.07 },
          0.05,
        )
    },
    { scope: root, dependencies: [index] },
  )

  return (
    <section ref={root} id="speakers" className="relative isolate overflow-hidden bg-white py-24 text-ink sm:py-32">
      <Container>
        <div className="relative">
          {/* Large screens: sits in the section's top-right corner (flush with the viewport edge)
              and spans down to the divider, as a square */}
          <TedxX className="absolute right-0 hidden sm:top-0 sm:block sm:w-[120px] md:w-[170px] lg:-top-32 lg:right-[calc((100%-100vw)/2)] lg:h-[calc(100%+10.5rem)] lg:w-auto" />
          <p data-reveal className="font-mono text-base tracking-[0.18em] text-ink/55 sm:text-lg">{'//MEET THE SPEAKERS'}</p>
          <SplitHeadline first={`${numberWord(SPEAKER_COUNT)} voices.`} second="One stage." className="mt-6" firstClassName="text-ink" />
        </div>

        {/* Divider — the big X ends on this line */}
        <div className="mt-10 border-t border-ink/15" aria-hidden="true" />

        {/* ── All speakers (until each one has a topic) ── */}
        {!BY_TOPIC && (
          <ul className="mt-14 grid auto-rows-fr grid-cols-2 gap-4 pr-1.5 pb-1.5 sm:mt-16 md:grid-cols-4 md:gap-5 lg:gap-6">
            {ALL_SPEAKERS.map((s) => (
              <li key={s.name} data-reveal>
                <PersonCard name={s.name} role={s.role} photo={s.photo} photoFit={s.photoFit} photoZoom={s.photoZoom} look={DEFAULT_LOOK} />
              </li>
            ))}
          </ul>
        )}

        {/* ── Topic stage ── */}
        {BY_TOPIC && (
        <div className="mt-14 sm:mt-16" aria-roledescription="carousel" aria-label="Speakers by topic">
          <div data-reveal className="flex flex-col gap-6 border-b border-ink/15 pb-6 md:flex-row md:items-end md:justify-between md:gap-10">
            <div className="min-w-0" aria-live="polite">
              <h3 className="stage-title text-[clamp(1.75rem,3.4vw,3.25rem)] leading-[0.98] tracking-[-0.025em] uppercase">
                {stage.title}
              </h3>
            </div>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => goRef.current(-1)}
                aria-label="Previous topic"
                className="grid size-12 place-items-center border border-ink/30 text-ink transition-colors hover:border-ink"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goRef.current(1)}
                className="inline-flex h-12 items-center gap-3 bg-ink px-5 font-mono text-xs tracking-[0.18em] text-white uppercase shadow-[4px_4px_0_0_#eb0028] transition-transform hover:-translate-y-0.5 sm:px-6 sm:text-sm"
              >
                Next topic <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <ul className="mt-8 grid auto-rows-fr grid-cols-2 gap-4 pr-1.5 pb-1.5 md:grid-cols-4 md:gap-5 lg:gap-6">
            {stage.speakers.map((s) => (
              <li key={s.name} data-reveal className="stage-card">
                <PersonCard name={s.name} role={s.role} photo={s.photo} photoFit={s.photoFit} photoZoom={s.photoZoom} look={stage.look} />
              </li>
            ))}
          </ul>
        </div>
        )}

        {/* ── Moderators: same cards, centred in the row (hidden while there are none) ── */}
        {MODERATORS.length > 0 && (
        <div className="mt-20 sm:mt-24">
          <h3 data-reveal className="text-center text-[clamp(1.4rem,2.4vw,2.25rem)] leading-[0.98] tracking-[-0.02em] text-ink uppercase">
            Moderators
          </h3>
          <ul className="mt-8 grid auto-rows-fr grid-cols-2 gap-4 pr-1.5 pb-1.5 md:grid-cols-4 md:gap-5 lg:gap-6">
            {MODERATORS.map((m, i) => (
              <li key={m.name} data-reveal className={cn(i === 0 && 'md:col-start-2')}>
                <PersonCard name={m.name} role={m.role} photo={m.photo} photoFit={m.photoFit} photoZoom={m.photoZoom} look={DEFAULT_LOOK} />
              </li>
            ))}
          </ul>
        </div>
        )}
      </Container>
    </section>
  )
}
