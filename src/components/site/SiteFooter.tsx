import { ArrowUp } from 'lucide-react'
import type { ReactNode } from 'react'
import { AGENDA, EVENT, EVENT_DATE, INSTAGRAM_URL, NAV_LINKS } from '@/data/site'
import { Container, InstagramIcon, Logo } from './primitives'

const allItems = AGENDA.flatMap((p) => p.items)
const DOORS = allItems[0].time.split(' – ')[0]
const ENDS = allItems[allItems.length - 1].time.split(' – ').at(-1)
const DATE_LONG = EVENT_DATE.toLocaleDateString('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'Africa/Tunis',
})

type NavId = (typeof NAV_LINKS)[number]['id']
const LINK_GROUPS: { title: string; ids: NavId[] }[] = [
  { title: 'Explore', ids: ['about', 'topics', 'speakers', 'agenda'] },
  { title: 'Quick links', ids: ['countdown', 'register', 'contact'] },
]

const EVENT_ROWS = [
  { label: 'Date', value: DATE_LONG },
  { label: 'Time', value: `${DOORS} – ${ENDS}` },
  { label: 'Venue', value: EVENT.country },
]

function Column({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div data-reveal className={className}>
      <h2 className="text-base text-white">{title}</h2>
      <div className="mt-4">{children}</div>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black py-10">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-[1.3fr_0.7fr_0.7fr_1fr_auto] xl:gap-12">
          {/* Brand */}
          <div data-reveal className="col-span-2 sm:col-span-3 xl:col-span-1">
            <Logo size="md" />
            <p className="mt-5 max-w-[300px] text-sm leading-relaxed text-muted-ink/80">
              This independent TEDx event is operated under license from TED.
            </p>
          </div>

          {/* Links, in two groups */}
          {LINK_GROUPS.map((group) => (
            <Column key={group.title} title={group.title}>
              <nav aria-label={group.title}>
                <ul className="space-y-2">
                  {group.ids.map((id) => {
                    const link = NAV_LINKS.find((l) => l.id === id)
                    return (
                      <li key={id}>
                        <a href={`/#${id}`} className="text-sm text-bone/70 transition-colors hover:text-white">
                          {link?.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>
            </Column>
          ))}

          {/* Event */}
          <Column title="Event">
            <dl className="space-y-3">
              {EVENT_ROWS.map((row) => (
                <div key={row.label}>
                  <dt className="text-xs text-muted-ink">{row.label}</dt>
                  <dd className="mt-0.5 text-sm text-bone">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Column>

          {/* AIESEC + follow */}
          <div data-reveal className="flex flex-col items-start gap-5">
            <img
              src="/partners/aiesec.png"
              alt="AIESEC"
              width={757}
              height={205}
              loading="lazy"
              decoding="async"
              className="h-14 w-auto"
            />
            <div className="flex items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid size-[42px] place-items-center border border-white/20 text-white transition-colors hover:border-white/60"
              >
                <InstagramIcon className="size-4" />
              </a>
              {/* Square icon button on phones (sits next to Instagram); labelled from sm up */}
              <a
                href="/#top"
                aria-label="Back to top"
                className="label-mono inline-flex h-[42px] w-[42px] items-center justify-center gap-3 border border-white/20 text-[0.625rem] whitespace-nowrap text-bone transition-colors hover:border-white/60 sm:w-auto sm:px-5"
              >
                <span className="hidden sm:inline">Back to top</span> <ArrowUp className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
