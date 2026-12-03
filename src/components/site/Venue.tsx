import { ArrowUpRight } from 'lucide-react'
import { EVENT } from '@/data/site'
import { Container } from './primitives'

/**
 * The venue: a black & white photo of the hotel in a framed panel, with a white
 * card naming it (top-right on larger screens, under the photo on phones).
 */
export function Venue() {
  return (
    <section id="venue" className="relative isolate overflow-hidden border-t border-white/10 bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines" aria-hidden="true" />

      <Container>
        <p data-reveal className="font-mono text-base tracking-[0.18em] text-white/60 sm:text-lg">
          {'//THE VENUE'}
        </p>

        <div
          data-reveal
          className="group relative mt-10 mr-3 mb-3 overflow-hidden border-2 border-white bg-white shadow-[12px_12px_0_0_#eb0028] sm:mt-12"
        >
          <div className="relative aspect-16/10 overflow-hidden sm:aspect-16/9 lg:aspect-21/9">
            <img
              src="/images/venue-orient-palace.webp"
              alt={`${EVENT.venue}, ${EVENT.city}: the white hotel facade framed by palm trees`}
              width={900}
              height={500}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-[50%_30%] brightness-95 contrast-125 grayscale motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-expo motion-safe:group-hover:scale-[1.03]"
            />
          </div>

          {/* Name card: under the photo on phones, on it (top-right) from sm up */}
          <div className="relative border-t-2 border-ink bg-white px-6 py-6 text-ink sm:absolute sm:top-6 sm:right-6 sm:border-t-0 sm:px-6 sm:py-5 sm:shadow-[6px_6px_0_0_#000000] lg:top-7 lg:right-7">
            <h2 className="text-[clamp(1.9rem,6vw,2.6rem)] leading-[0.98] tracking-[-0.035em] uppercase sm:text-[clamp(1.4rem,2.3vw,2.1rem)]">
              <span className="block">{EVENT.venue}</span>
              <span className="block text-ted">{EVENT.city}.</span>
            </h2>
            <a
              href={EVENT.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-ink uppercase underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ted hover:decoration-ted"
            >
              Open in Maps <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
