import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { TOPICS } from '@/data/site'
import { cn } from '@/lib/utils'
import { HatchedBand } from './HatchedBand'
import { Container, SplitHeadline } from './primitives'

/** Selected-card styles alternate TED red / white. */
function selectedStyle(i: number) {
  return i % 2 === 1
    ? 'border-ink bg-white text-ink shadow-[9px_9px_0_0_#eb0028] rotate-[1.2deg]'
    : 'border-white bg-ted text-white shadow-[9px_9px_0_0_#ffffff] rotate-[-1deg]'
}

export function Topics() {
  const [active, setActive] = useState(0)
  const topic = TOPICS[active]

  return (
    <section id="topics" className="relative isolate overflow-hidden border-t border-white/10 bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines" aria-hidden="true" />

      <Container>
        <div className="relative">
          <HatchedBand />
          <p data-reveal className="font-mono text-base tracking-[0.18em] text-white/60 sm:text-lg">{'//FEATURED TALKS'}</p>
          <SplitHeadline first="Three topics." second="Zero boring." className="mt-6" firstClassName="text-white" />
        </div>

        <p data-reveal className="mt-10 border-t border-white/10 pt-8 text-[clamp(0.95rem,0.95vw,1.125rem)] leading-[1.75] text-white/75">
          The three currents shaping this edition—from artificial intelligence and influence to ideas proudly made in
          Tunisia and ready for the world.
        </p>

        {/* Topic selector */}
        <div className="mt-12 grid gap-6 pr-2 md:grid-cols-3 md:gap-5 lg:gap-6" role="group" aria-label="Choose a topic">
          {TOPICS.map((t, i) => {
            const isActive = i === active
            const onWhite = isActive && i % 2 === 1
            return (
              <button
                key={t.title}
                data-reveal
                type="button"
                aria-pressed={isActive}
                aria-controls="topic-panel"
                onClick={() => setActive(i)}
                className={cn(
                  'group flex min-h-[220px] flex-col justify-between gap-8 border p-6 text-left transition-[transform,background-color,box-shadow,border-color] duration-300 ease-out-expo sm:p-7 lg:min-h-[300px] lg:p-8',
                  isActive ? selectedStyle(i) : 'border-white/20 bg-black text-white hover:-translate-y-1 hover:border-white/50',
                )}
              >
                <span className="text-[clamp(1.6rem,2.4vw,2.4rem)] leading-none tracking-[-0.02em] uppercase">{t.title}</span>
                <span
                  className={cn(
                    'flex items-center justify-between border-t pt-4 font-mono text-xs tracking-[0.18em] uppercase sm:text-sm',
                    onWhite ? 'border-ink/20' : 'border-white/20',
                  )}
                >
                  Explore topic
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected topic */}
        <div id="topic-panel" data-reveal className="mt-10 border border-white/20 bg-black p-6 sm:p-10 lg:p-14" aria-live="polite">
          <div key={active} className="animate-panel grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
            <h3 className="text-[clamp(2.3rem,5vw,5rem)] leading-[0.96] tracking-[-0.03em] text-white uppercase">{topic.title}</h3>
            <p className="text-[clamp(1rem,1.1vw,1.2rem)] leading-[1.75] text-white/75">{topic.description}</p>
          </div>
        </div>
      </Container>
    </section>
  )
}
