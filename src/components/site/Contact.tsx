import { ArrowUpRight } from 'lucide-react'
import { TEAM } from '@/data/site'
import { cn } from '@/lib/utils'
import { WeavingLines } from './HeaderArt'
import { Container, SplitHeadline } from './primitives'

/** Per-person accent: offset shadow + role / arrow colour (class strings stay literal for Tailwind). */
const LOOKS = {
  red: { card: 'shadow-[8px_8px_0_0_#dc0029] hover:shadow-[12px_12px_0_0_#dc0029]', accent: 'text-ted' },
  volt: { card: 'shadow-[8px_8px_0_0_#beff3e] hover:shadow-[12px_12px_0_0_#beff3e]', accent: 'text-volt' },
  cream: { card: 'shadow-[8px_8px_0_0_#fdf6da] hover:shadow-[12px_12px_0_0_#fdf6da]', accent: 'text-cream' },
} as const

function ContactRow({ href, label, value, accent }: { href: string; label: string; value: string; accent: string }) {
  return (
    <a href={href} className="group/row flex items-center gap-4 border-b border-white/10 py-3.5 transition-colors last:border-b-0 hover:border-white/30">
      <span className="w-12 shrink-0 font-mono text-xs tracking-[0.18em] text-muted-ink uppercase">{label}</span>
      <span className="min-w-0 flex-1 truncate text-[0.95rem] text-bone/85 transition-colors group-hover/row:text-white">{value}</span>
      <ArrowUpRight
        className={cn('size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5', accent)}
        aria-hidden="true"
      />
    </a>
  )
}

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden border-t border-white/10 bg-ink-2 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines" aria-hidden="true" />

      <Container>
        <div className="relative">
          {/* Runs from the section's top edge to the divider, out to the viewport's right edge */}
          <WeavingLines className="absolute -top-32 right-[calc((100%-100vw)/2)] hidden h-[calc(100%+10.5rem)] w-[clamp(300px,32vw,600px)] md:block" />
          <p data-reveal className="font-mono text-base tracking-[0.18em] text-muted-ink sm:text-lg">{'//CONTACT THE TEAM'}</p>
          <SplitHeadline first="Let's make" second="waves." className="mt-6" firstClassName="text-bone" />
        </div>

        <p data-reveal className="mt-10 border-t border-white/10 pt-8 text-[clamp(0.95rem,0.95vw,1.125rem)] leading-[1.75] text-bone/75">
          Questions about the event, partnerships or the participant experience? Reach the right person directly.
        </p>

        <ul className="mt-12 grid gap-8 pr-3 pb-3 xl:grid-cols-3 xl:gap-6">
          {TEAM.map((p) => {
            const look = LOOKS[p.badge]
            return (
              <li
                key={p.email}
                data-reveal
                className={cn(
                  'flex flex-col border border-white/20 bg-black px-6 pt-6 pb-2 transition-[transform,box-shadow] duration-300 ease-out-expo hover:-translate-y-1 sm:px-7 sm:pt-7',
                  look.card,
                )}
              >
                <p className={cn('font-mono text-xs tracking-[0.18em] uppercase sm:text-sm', look.accent)}>{p.role}</p>

                <h3 className="mt-5 truncate text-[clamp(1.6rem,2.1vw,2.5rem)] leading-none tracking-[-0.03em] whitespace-nowrap text-bone uppercase">
                  {p.name}
                </h3>

                <div className="mt-6 border-t border-white/10">
                  <ContactRow href={`mailto:${p.email}`} label="Email" value={p.email} accent={look.accent} />
                  <ContactRow href={`tel:${p.phone.replace(/\s/g, '')}`} label="Call" value={p.phone} accent={look.accent} />
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
