import { PARTNERS } from '@/data/site'
import { Container, SplitHeadline } from './primitives'

/**
 * Partners by tier, everything left-aligned: the tier name, then its logos below.
 * Every logo gets the same white tile with the site's red hard shadow, shown in
 * black & white and back to colour on hover.
 */
export function Partners() {
  return (
    <section id="partners" className="relative isolate overflow-hidden border-t border-white/10 bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines" aria-hidden="true" />

      <Container>
        <p data-reveal className="font-mono text-base tracking-[0.18em] text-white/60 sm:text-lg">
          {'//OUR PARTNERS'}
        </p>
        <SplitHeadline first="Behind" second="the wave." className="mt-6" firstClassName="text-white" />

        <div className="mt-10 border-b border-white/10">
          {PARTNERS.map((group) => (
            <div
              key={group.tier}
              className="border-t border-white/10 py-9 sm:py-10"
            >
              <h3
                data-reveal
                className="text-[clamp(1.35rem,1.9vw,1.85rem)] leading-[1.05] tracking-[-0.02em] text-white uppercase"
              >
                {group.tier}
              </h3>

              <ul className="mt-6 grid grid-cols-3 gap-3 pr-1.5 pb-1.5 sm:mt-7 sm:grid-cols-4 sm:gap-4 lg:grid-cols-6 xl:grid-cols-7">
                {group.logos.map((p) => (
                  <li
                    key={p.name}
                    data-reveal
                    className="group aspect-[4/3] bg-white p-3 shadow-[5px_5px_0_0_#eb0028] transition-transform duration-300 ease-out-expo hover:-translate-y-1 sm:p-4"
                  >
                    {/* Pinned inside the tile, so a tall logo never stretches it */}
                    <div className="relative size-full">
                      <img
                        src={p.logo}
                        alt={p.name}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 size-full object-contain grayscale transition-[filter] duration-300 group-hover:grayscale-0"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
