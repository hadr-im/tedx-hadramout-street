import type { CSSProperties } from 'react'
import { EVENT_DATE } from '@/data/site'
import { useCountdown } from '@/hooks/useCountdown'
import { cn } from '@/lib/utils'
import { FlipNumber } from './FlipNumber'
import { Container, SplitHeadline, Sticker } from './primitives'

function TimeCard({ value, label, inverted }: { value: string; label: string; inverted?: boolean }) {
  return (
    <div
      data-reveal
      className={cn(
        'flex min-h-[150px] flex-col justify-between gap-8 p-5 shadow-[8px_8px_0_0_#dc0029] sm:min-h-[200px] sm:p-7 lg:min-h-[240px] lg:p-8',
        inverted ? 'bg-white text-ink' : 'border border-white/20 bg-black text-white',
      )}
      // Flip flaps and the seam use the card colour so they read as part of the card.
      style={{ '--flip-bg': inverted ? '#ffffff' : '#000000' } as CSSProperties}
    >
      <span className={cn('font-mono text-xs tracking-[0.18em] uppercase sm:text-sm', inverted ? 'text-ink/55' : 'text-muted-ink')}>
        {label}
      </span>
      <FlipNumber value={value} className="text-[clamp(3.1rem,7vw,7.5rem)] tracking-[-0.045em]" />
    </div>
  )
}

export function Countdown() {
  const { days, hours, minutes, seconds } = useCountdown(EVENT_DATE)
  const pad = (n: number, len = 2) => String(n).padStart(len, '0')

  return (
    <section id="countdown" className="relative isolate overflow-hidden border-t border-white/10 bg-ink-2 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines" aria-hidden="true" />

      <Container>
        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal className="font-mono text-base tracking-[0.18em] text-muted-ink sm:text-lg">{'//THE STAGE OPENS IN'}</p>
            <SplitHeadline first="The next wave" second="starts here." className="mt-6" firstClassName="text-bone" />
          </div>

          {/* Phones: small, top-right above the label. Larger screens: beside the headline. */}
          <div data-reveal className="absolute -top-14 right-0 md:static md:pb-28">
            <Sticker
              rotate={3}
              className="gap-2 px-3.5 py-2 text-[0.6875rem] shadow-[4px_4px_0_0_#dc0029] md:gap-3.5 md:px-7 md:py-4 md:text-base md:shadow-[6px_6px_0_0_#dc0029]"
            >
              <span className="size-2 rounded-full bg-ted md:size-2.5" aria-hidden="true" />
              Live countdown
            </Sticker>
          </div>
        </div>

        <div
          className="mt-10 grid grid-cols-2 gap-x-5 gap-y-7 border-t border-white/10 pt-10 pr-2 sm:mt-12 sm:pt-12 lg:grid-cols-4 lg:gap-6"
          role="timer"
          aria-live="off"
          aria-label={`${days} days, ${hours} hours, ${minutes} minutes and ${seconds} seconds until the event`}
        >
          <TimeCard value={pad(days, 3)} label="Days" inverted />
          <TimeCard value={pad(hours)} label="Hours" />
          <TimeCard value={pad(minutes)} label="Minutes" />
          <TimeCard value={pad(seconds)} label="Seconds" />
        </div>
      </Container>
    </section>
  )
}
