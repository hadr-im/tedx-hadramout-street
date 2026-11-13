import { useRef } from 'react'
import { AGENDA, type AgendaItem } from '@/data/site'
import { gsap, useGSAP } from '@/lib/gsap'
import { numberWord } from '@/lib/number-words'
import { cn } from '@/lib/utils'
import { HatchedBand } from './HatchedBand'
import { Container, SplitHeadline } from './primitives'

const talkCount = AGENDA.flatMap((p) => p.items).filter((i) => i.type === 'talk').length

const mono = 'font-mono text-xs tracking-[0.18em] uppercase'

/**
 * Card look per event type: background + hard offset shadow colour, in the
 * same spirit as the speaker and topic cards. Class strings stay literal for Tailwind.
 */
const LOOKS: Record<AgendaItem['type'], { card: string; time: string; tag: string; detail: string }> = {
  talk: {
    card: 'border border-white/20 bg-black text-white shadow-[6px_6px_0_0_#eb0028]',
    time: 'text-white/60',
    tag: 'text-white',
    detail: 'text-white/65',
  },
  keynote: {
    card: 'border border-white/20 bg-black text-white shadow-[6px_6px_0_0_#eb0028]',
    time: 'text-white/60',
    tag: 'text-ted',
    detail: 'text-white/65',
  },
  qna: {
    card: 'border border-white/20 bg-black text-white shadow-[6px_6px_0_0_#ffffff]',
    time: 'text-white/60',
    tag: 'text-white',
    detail: 'text-white/65',
  },
  ceremony: {
    card: 'bg-white text-ink shadow-[6px_6px_0_0_#eb0028]',
    time: 'text-ink/55',
    tag: 'text-ted',
    detail: 'text-ink/65',
  },
  break: {
    card: 'bg-ted text-white shadow-[6px_6px_0_0_#ffffff]',
    time: 'text-white/75',
    tag: 'text-white',
    detail: 'text-white/75',
  },
}

/** One agenda event. Talks and keynotes show the tag top-right and the speaker / partner as the title. */
function AgendaEntry({ item }: { item: AgendaItem }) {
  const look = LOOKS[item.type]
  const tagged = item.type === 'talk' || item.type === 'keynote'
  return (
    <div className={cn('agenda-card px-5 py-3.5 sm:px-6 sm:py-4', look.card)}>
      <div className={cn('flex items-center justify-between gap-4', mono)}>
        <span className={cn('tabular-nums', look.time)}>{item.time}</span>
        {tagged && <span className={look.tag}>{item.title}</span>}
      </div>
      <p className="mt-2.5 truncate text-[clamp(1.2rem,1.35vw,1.5rem)] leading-none tracking-[-0.02em] uppercase">
        {tagged ? item.detail : item.title}
      </p>
      {!tagged && item.detail && <p className={cn('mt-1.5 text-sm', look.detail)}>{item.detail}</p>}
    </div>
  )
}

export function Agenda() {
  const root = useRef<HTMLElement>(null)

  // Entries fade up once, part by part, when the agenda comes into view.
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          gsap.utils.toArray<HTMLElement>('.agenda-part').forEach((part, i) => {
            gsap.from(part.querySelectorAll('.agenda-card'), {
              y: 18,
              autoAlpha: 0,
              duration: 0.5,
              ease: 'power3.out',
              stagger: 0.05,
              delay: i * 0.12,
              scrollTrigger: { trigger: part, start: 'top 80%', once: true },
            })
          })
        },
        root,
      )
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} id="agenda" className="relative isolate overflow-hidden border-t border-white/10 bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines" aria-hidden="true" />

      <Container>
        <div className="relative">
          <HatchedBand />
          <p data-reveal className="font-mono text-base tracking-[0.18em] text-white/60 sm:text-lg">{'//AGENDA'}</p>
          <SplitHeadline first="One day." second={`${numberWord(talkCount)} talks.`} className="mt-6" firstClassName="text-white" />
        </div>

        <div className="mt-10 grid gap-16 border-t border-white/10 pt-12 sm:pt-14 lg:grid-cols-3 lg:gap-8 xl:gap-10">
          {AGENDA.map((part) => (
            <div key={part.part} className="agenda-part">
              <h3 data-reveal className="border-b border-white/10 pb-5 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-none tracking-[-0.02em] text-white uppercase">
                {part.part}
              </h3>

              <ol className="mt-6 flex flex-col gap-6 pr-1.5 pb-1.5">
                {part.items.map((item) => (
                  <li key={item.time + item.title}>
                    <AgendaEntry item={item} />
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
