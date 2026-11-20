import { MessageCircleQuestionMark, MicVocal, Timer, type LucideIcon } from 'lucide-react'
import { Fragment } from 'react'
import { Container, SplitHeadline } from './primitives'

/** What a TEDx talk looks like, in three beats. */
const FORMAT: { icon: LucideIcon; title: string; line: string }[] = [
  { icon: Timer, title: '18 min', line: 'Per talk' },
  { icon: MicVocal, title: 'Many voices', line: 'And different speakers' },
  { icon: MessageCircleQuestionMark, title: 'Live Q&A', line: 'To ask the speakers' },
]

/** Separator: the logo's "x", in red, between two faint hairlines. */
function Separator() {
  return (
    <span className="hidden shrink-0 flex-col items-center gap-3 md:flex" aria-hidden="true">
      <span className="h-8 w-px bg-white/20" />
      {/* The "x" from the TEDx logo: same typeface, weight and red */}
      <span className="font-logo text-[1.6rem] leading-[0.7] font-black tracking-[-0.05em] text-ted">x</span>
      <span className="h-8 w-px bg-white/20" />
    </span>
  )
}

/** Three beats straight on the black: icon in a white disc with a red hard shadow, title + a short line. */
function FormatBand() {
  return (
    <ul className="mt-20 flex flex-col gap-9 sm:mt-24 md:grid md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center md:gap-6 lg:gap-10">
      {FORMAT.map(({ icon: Icon, title, line }, i) => (
        <Fragment key={title}>
          {i > 0 && <Separator />}
          <li data-reveal className="group flex items-center gap-4 sm:gap-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-ted shadow-[4px_4px_0_0_#eb0028] transition-transform duration-300 ease-out-expo group-hover:-rotate-12 sm:size-16 lg:size-[4.5rem]">
              <Icon className="size-7 sm:size-8" strokeWidth={2.1} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[clamp(1.5rem,2.3vw,2.25rem)] leading-none tracking-[-0.03em] whitespace-nowrap text-white uppercase">
                {title}
              </span>
              <span className="mt-2 block font-wordmark text-base leading-snug font-light whitespace-nowrap text-white sm:text-lg">
                {line}
              </span>
            </span>
          </li>
        </Fragment>
      ))}
    </ul>
  )
}

/** "Waves of Change": the edition's theme, with a stage photo, then the talk format band. */
export function WavesOfChange() {
  return (
    <section id="theme" className="relative isolate overflow-hidden border-t border-white/10 bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines" aria-hidden="true" />

      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16 xl:gap-20">
          <div className="min-w-0">
            <p data-reveal className="font-mono text-base tracking-[0.18em] text-white/60 sm:text-lg">
              {'//THE THEME'}
            </p>
            <SplitHeadline first="Waves of" second="change." className="mt-6" firstClassName="text-white" />
            <p
              data-reveal
              className="mt-10 text-[clamp(0.95rem,0.95vw,1.125rem)] leading-[1.75] text-white/75"
            >
              Every change starts with a spark: an idea, a new perspective, the courage to challenge the status quo. Like
              a wave, one voice can travel far beyond where it began. Progress isn&apos;t about watching the world
              change; it&apos;s about having the courage to shape it.
            </p>
          </div>

          {/* Same treatment as the topic photos: black & white, white frame, red hard shadow */}
          <figure
            data-reveal
            className="relative mr-2.5 mb-2.5 w-full max-w-[360px] sm:mr-3 sm:mb-3 sm:max-w-[440px] lg:mt-4 lg:max-w-[480px] lg:justify-self-end"
          >
            {/* Black & white made from the red channel (like a red lens filter): the red TEDx letters come out bright */}
            <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
              <filter id="waves-red-bw" colorInterpolationFilters="sRGB">
                <feColorMatrix type="matrix" values="1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 1 0" />
              </filter>
            </svg>
            <div className="group relative isolate rotate-[1deg] overflow-hidden border-2 border-white bg-white/5 shadow-[8px_8px_0_0_#eb0028] sm:shadow-[10px_10px_0_0_#eb0028]">
              <img
                src="/images/waves-tedx-stage.webp"
                alt="A TEDx stage: giant TEDx letters standing behind the round carpet where speakers give their talks"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="aspect-3/2 w-full object-cover [filter:url(#waves-red-bw)_contrast(1.1)] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-expo motion-safe:group-hover:scale-[1.04]"
              />
              {/* Hover: multiply with TED red = a red / black duotone */}
              <div
                className="pointer-events-none absolute inset-0 bg-ted opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-100"
                aria-hidden="true"
              />
            </div>
          </figure>
        </div>

        <FormatBand />
      </Container>
    </section>
  )
}
