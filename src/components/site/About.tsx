import { ArrowUpRight } from 'lucide-react'
import { TEDX_PROGRAM_URL } from '@/data/site'
import { Container, RotatingBadge, SplitHeadline, XMark } from './primitives'

export function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden bg-ink py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 grid-lines" />
        <XMark className="absolute bottom-[16%] left-[-3%] w-[min(16vw,140px)] text-white/[0.035]" />
      </div>

      <Container>
        <div className="relative">
          <RotatingBadge className="absolute -top-12 right-0 w-[84px] sm:top-0 sm:w-[120px] lg:w-[144px]" />
          <p data-reveal className="font-mono text-base tracking-[0.18em] text-white/60 sm:text-lg">{'//WHAT IS TEDX'}</p>
          <SplitHeadline first="Small stage." second="Big ripple." className="mt-6" firstClassName="text-white" />
        </div>

        <p data-reveal className="mt-10 border-t border-white/10 pt-8 text-[clamp(0.95rem,0.95vw,1.125rem)] leading-[1.75] text-white/75">
          TED is a nonprofit devoted to ideas worth spreading, bringing powerful thinking to audiences around the world
          through concise, memorable talks. TEDx brings that spirit to local communities. TEDx Hadramout Street is
          independently organized, rooted in our place, and open to ideas with no borders.
        </p>

        {/* TED vs TEDx */}
        <div data-reveal className="relative mt-14 mr-3 mb-3 bg-white text-ink shadow-[12px_12px_0_0_#eb0028] sm:mt-16">
          <div className="relative overflow-hidden px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <span
              className="pointer-events-none absolute -top-14 -right-14 size-[170px] rounded-full border-[22px] border-ted sm:-top-12 sm:-right-12 lg:size-[220px] lg:border-[28px]"
              aria-hidden="true"
            />
            {/* A bigger ring, bottom-left, cropped by the panel edge like the top-right one */}
            <span
              className="pointer-events-none absolute -bottom-24 -left-24 size-[230px] rounded-full border-[26px] border-ted sm:-bottom-24 sm:-left-20 lg:-bottom-32 lg:-left-24 lg:size-[340px] lg:border-[36px]"
              aria-hidden="true"
            />

            <div className="relative grid gap-8 md:grid-cols-2 md:gap-6 lg:gap-10">
              <article data-reveal className="flex -rotate-[1.4deg] flex-col gap-4 border-2 border-ink bg-white p-6 shadow-[6px_6px_0_0_#000] sm:gap-5 sm:p-8 lg:p-10">
                <h3 className="text-[clamp(2.25rem,4.6vw,3.75rem)] leading-none tracking-[-0.03em] text-ted">TED</h3>
                <p className="max-w-[46ch] text-base leading-relaxed text-ink/75 sm:text-lg">
                  A global platform where powerful ideas are shared through concise talks. Since 1984, TED Talks on
                  science, technology, culture and more have reached millions of people, in over 100 languages.
                </p>
              </article>
              <article data-reveal className="flex rotate-[1.4deg] flex-col gap-4 border-2 border-ink bg-ink p-6 shadow-[6px_6px_0_0_#eb0028] sm:gap-5 sm:p-8 lg:p-10">
                <h3 className="text-[clamp(2.25rem,4.6vw,3.75rem)] leading-none tracking-[-0.03em] text-ted">TEDx</h3>
                <p className="max-w-[46ch] text-base leading-relaxed text-white/75 sm:text-lg">
                  A locally organized event bringing the TED experience into our community. Live speakers and TED Talk
                  videos come together to spark real conversations and connections, organized independently under a free
                  license from TED.
                </p>
              </article>
            </div>

            <div data-reveal className="relative mt-12 flex justify-end sm:mt-16">
              <a
                href={TEDX_PROGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-ink px-5 py-4 font-mono text-[0.6875rem] tracking-[0.16em] whitespace-nowrap text-white uppercase transition-colors hover:bg-ted sm:px-7 sm:py-5 sm:text-sm sm:tracking-[0.28em]"
              >
                Independently organized <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
