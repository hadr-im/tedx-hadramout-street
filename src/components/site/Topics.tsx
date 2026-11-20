import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { TOPICS } from '@/data/site'
import { cn } from '@/lib/utils'
import { HatchedBand } from './HatchedBand'
import { Container, SplitHeadline } from './primitives'

/** One photo per topic, by index in TOPICS. Shown in black & white; credits in public/images/CREDITS.md. */
const TOPIC_IMAGES: { src: string; alt: string }[] = [
  {
    src: '/images/topic-ai.webp',
    alt: "A child's finger touching the fingertip of a white robotic hand",
  },
  {
    src: '/images/topic-influence.webp',
    alt: 'A speaker with a microphone, seen from behind, facing a crowd holding up their phone lights',
  },
  {
    src: '/images/topic-tunisia.webp',
    alt: 'Sidi Bou Said, Tunisia: a white dome and a palm tree above the Mediterranean',
  },
]

/** Warm the cache for the other topics' photos so switching topic is instant. */
let topicImagesPreloaded = false
function preloadTopicImages() {
  if (topicImagesPreloaded) return
  topicImagesPreloaded = true
  for (const { src } of TOPIC_IMAGES) {
    const img = new Image()
    img.decoding = 'async'
    img.src = src
  }
}

/** Selected-card styles alternate TED red / white. */
function selectedStyle(i: number) {
  return i % 2 === 1
    ? 'border-ink bg-white text-ink shadow-[9px_9px_0_0_#eb0028] rotate-[1.2deg]'
    : 'border-white bg-ted text-white shadow-[9px_9px_0_0_#ffffff] rotate-[-1deg]'
}

export function Topics() {
  const [active, setActive] = useState(0)
  const topic = TOPICS[active]
  const image = TOPIC_IMAGES[active]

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
          {/* Title + description on the left, the topic's photo top-right */}
          <div
            key={active}
            className="animate-panel grid items-start gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20"
          >
            <div className="flex min-w-0 flex-col gap-6 sm:gap-8">
              <h3 className="text-[clamp(2rem,4.2vw,4.25rem)] leading-[0.96] tracking-[-0.03em] break-words text-white uppercase">
                {topic.title}
              </h3>
              <p className="text-[clamp(1rem,1.1vw,1.2rem)] leading-[1.75] text-white/75">{topic.description}</p>
            </div>
            {image && (
              <figure className="relative mr-2 mb-2 w-full max-w-[320px] sm:mr-3 sm:mb-3 sm:max-w-[360px] lg:max-w-[400px] lg:justify-self-end">
                <div
                  className={cn(
                    'group relative isolate overflow-hidden border-2 border-white bg-white/5 shadow-[6px_6px_0_0_#eb0028] sm:shadow-[8px_8px_0_0_#eb0028]',
                    active % 2 === 1 ? 'rotate-[1deg]' : '-rotate-[1deg]',
                  )}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    onLoad={preloadTopicImages}
                    className="aspect-3/2 w-full object-cover brightness-95 contrast-125 grayscale motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-expo motion-safe:group-hover:scale-[1.04]"
                  />
                  {/* Hover: multiply with TED red = a red / black duotone */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-ted opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </div>
              </figure>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
