import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { SPEAKER_GROUPS, SPEAKERS, TOPICS } from '@/data/site'
import { gsap, useGSAP } from '@/lib/gsap'
import { numberWord } from '@/lib/number-words'
import { cn } from '@/lib/utils'
import { Container, SplitHeadline, TedxX } from './primitives'

/*
 * Every card is a black "stage". A speaker's photo — a transparent cut-out PNG —
 * is shown in black & white with a coloured outline that hugs their shape
 * (CSS drop-shadows on the alpha), plus a hard offset shadow. Colours follow
 * the topic. Until a photo exists, the stage shows a quiet placeholder.
 */
type Look = {
  /** Outline colour around the cut-out photo. */
  outline: string
  /** Static class strings (Tailwind needs them literal): offset shadow + caption accent. */
  shadow: string
  accent: string
}

const TOPIC_LOOKS: Record<'ai' | 'influence' | 'tunisia', Look> = {
  ai: {
    outline: '#dc0029',
    shadow: 'shadow-[6px_6px_0_0_#dc0029] hover:shadow-[10px_10px_0_0_#dc0029]',
    accent: 'text-ted',
  },
  influence: {
    outline: '#beff3e',
    shadow: 'shadow-[6px_6px_0_0_#beff3e] hover:shadow-[10px_10px_0_0_#beff3e]',
    accent: 'text-volt',
  },
  // Made in Tunisia — the flag's red & white
  tunisia: {
    outline: '#ffffff',
    shadow: 'shadow-[6px_6px_0_0_#dc0029] hover:shadow-[10px_10px_0_0_#dc0029]',
    accent: 'text-white',
  },
}

/** Moderators — black + green. */
const MODERATOR_LOOK: Look = {
  outline: '#beff3e',
  shadow: 'shadow-[6px_6px_0_0_#beff3e] hover:shadow-[10px_10px_0_0_#beff3e]',
  accent: 'text-volt',
}

/** Black & white + a 3px outline following the cut-out's shape. */
const photoFilter = (c: string) =>
  `grayscale(1) contrast(1.05) drop-shadow(3px 0 0 ${c}) drop-shadow(-3px 0 0 ${c}) drop-shadow(0 3px 0 ${c}) drop-shadow(0 -3px 0 ${c})`

/** One person card — used for speakers and moderators alike. */
function PersonCard({ name, role, photo, look }: { name: string; role: string; photo?: string; look: Look }) {
  return (
    <article
      className={cn(
        'group flex aspect-[4/5] flex-col overflow-hidden border-2 border-ink bg-ink transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 lg:aspect-square',
        look.shadow,
      )}
    >
      <div className="relative flex-1 overflow-hidden">
        {photo ? (
          <img
            src={photo}
            alt={name}
            loading="lazy"
            decoding="async"
            className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-auto max-w-none object-contain object-bottom transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
            style={{ filter: photoFilter(look.outline), transformOrigin: '50% 100%' }}
          />
        ) : (
          <p className="absolute inset-0 grid place-items-center font-mono text-[0.625rem] tracking-[0.2em] text-white/30 uppercase sm:text-xs">
            Photo soon
          </p>
        )}
      </div>
      <div className="border-t-2 border-white/10 bg-ink px-4 py-3 font-mono tracking-[0.14em] uppercase">
        <p className="truncate text-[0.6875rem] text-cream sm:text-xs">{name}</p>
        <p className={cn('mt-1 truncate text-[0.625rem] sm:text-[0.6875rem]', look.accent)}>{role}</p>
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
const SPEAKER_COUNT = SPEAKERS.length - MODERATORS.length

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
    <section ref={root} id="speakers" className="relative isolate overflow-hidden bg-cream py-24 text-ink sm:py-32">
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

        {/* ── Topic stage ── */}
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
                className="inline-flex h-12 items-center gap-3 bg-ink px-5 font-mono text-xs tracking-[0.18em] text-cream uppercase shadow-[4px_4px_0_0_#dc0029] transition-transform hover:-translate-y-0.5 sm:px-6 sm:text-sm"
              >
                Next topic <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-4 pr-1.5 pb-1.5 md:grid-cols-4 md:gap-5 lg:gap-6">
            {stage.speakers.map((s) => (
              <li key={s.name} data-reveal className="stage-card">
                <PersonCard name={s.name} role={s.role} photo={s.photo} look={stage.look} />
              </li>
            ))}
          </ul>
        </div>

        {/* ── Moderators: same cards, black + green, centred in the row ── */}
        <div className="mt-20 sm:mt-24">
          <h3 data-reveal className="text-center text-[clamp(1.4rem,2.4vw,2.25rem)] leading-[0.98] tracking-[-0.02em] text-ink uppercase">
            Moderators
          </h3>
          <ul className="mt-8 grid grid-cols-2 gap-4 pr-1.5 pb-1.5 md:grid-cols-4 md:gap-5 lg:gap-6">
            {MODERATORS.map((m, i) => (
              <li key={m.name} data-reveal className={cn(i === 0 && 'md:col-start-2')}>
                <PersonCard name={m.name} role={m.role} photo={m.photo} look={MODERATOR_LOOK} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
