import { Container } from './primitives'

/**
 * Venue teaser: the real venue photo, heavily blurred and in black & white (baked
 * into the file so it can't be un-blurred), behind a white "still cooking" card.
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
          className="relative mt-10 mr-3 mb-3 overflow-hidden border-2 border-white shadow-[12px_12px_0_0_#eb0028] sm:mt-12"
        >
          <div className="relative aspect-4/5 sm:aspect-16/10 lg:aspect-21/9">
            <img
              src="/images/venue-blur.webp"
              alt=""
              width={1440}
              height={960}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full scale-110 object-cover"
            />
            {/* Veil: slightly darker at the edges */}
            <div
              className="absolute inset-0 bg-black/15 [background-image:radial-gradient(ellipse_at_center,transparent_40%,rgb(0_0_0/0.45)_100%)]"
              aria-hidden="true"
            />

            {/* Centre: white card with the headline */}
            <div className="absolute inset-0 grid place-items-center px-5">
              <div className="w-full max-w-max bg-white px-7 py-7 text-center text-ink shadow-[8px_8px_0_0_#000000] sm:px-12 sm:py-10">
                <h2 className="display-md font-normal">
                  <span className="block">The venue is</span>
                  <span className="block text-ted">still cooking.</span>
                </h2>

              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
