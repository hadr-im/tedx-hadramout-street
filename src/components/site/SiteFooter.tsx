import { ArrowUp } from 'lucide-react'
import type { ReactNode } from 'react'
import {
  AGENDA,
  EVENT,
  EVENT_DATE,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  NAV_LINKS,
  SECTION_VISIBLE,
  TEDX_EVENT_URL,
} from '@/data/site'
import { Container, InstagramIcon, Logo } from './primitives'

/** Same square for every social / external link: red glyph, white hairline frame. */
const iconBtn =
  'grid size-[42px] place-items-center border border-white/20 text-ted transition-colors hover:border-white/60'

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.46h-4v-4.84c0-1.16-.02-2.64-1.61-2.64-1.61 0-1.86 1.26-1.86 2.56v4.92h-4v-11Z" />
    </svg>
  )
}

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
const isShown = (id: NavId) => SECTION_VISIBLE[id as keyof typeof SECTION_VISIBLE] ?? true
const LINK_GROUPS: { title: string; ids: NavId[] }[] = [
  { title: 'Explore', ids: (['about', 'theme', 'topics', 'speakers', 'agenda', 'venue'] as NavId[]).filter(isShown) },
  { title: 'Quick links', ids: (['countdown', 'register', 'partners', 'contact'] as NavId[]).filter(isShown) },
]

const EVENT_ROWS = [
  { label: 'Date', value: DATE_LONG },
  { label: 'Time', value: `${DOORS} – ${ENDS}` },
  { label: 'Venue', value: `${EVENT.venue}, ${EVENT.city}` },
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
            <p className="mt-5 max-w-[300px] text-sm leading-relaxed text-white/50">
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
                        <a href={`/#${id}`} className="text-sm text-white/70 transition-colors hover:text-white">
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
                  <dt className="text-xs text-white/60">{row.label}</dt>
                  <dd className="mt-0.5 text-sm text-white">{row.value}</dd>
                </div>
              ))}
            </dl>
          </Column>

          {/* Follow + back to top */}
          <div data-reveal className="flex flex-col items-start gap-3">
            <div className="flex items-center gap-3">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={iconBtn}>
                <InstagramIcon className="size-4" />
              </a>
              {LINKEDIN_URL ? (
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
                  <LinkedInIcon className="size-4" />
                </a>
              ) : (
                // No page yet: same look, but not a link.
                <span aria-label="LinkedIn (coming soon)" title="LinkedIn: coming soon" role="img" className={iconBtn}>
                  <LinkedInIcon className="size-4" />
                </span>
              )}
              <a href={TEDX_EVENT_URL} target="_blank" rel="noopener noreferrer" aria-label="Our event page on ted.com" className={iconBtn}>
                <span className="font-logo text-[0.6875rem] leading-none font-black tracking-[-0.04em]" aria-hidden="true">
                  TED<sup className="text-[0.65em]">x</sup>
                </span>
              </a>
            </div>
            <div className="flex items-center gap-3">
              {/* Square icon button on phones (sits next to Instagram); labelled from sm up */}
              <a
                href="/#top"
                aria-label="Back to top"
                className="label-mono inline-flex h-[42px] w-[42px] items-center justify-center gap-3 border border-white/20 text-[0.625rem] whitespace-nowrap text-white transition-colors hover:border-white/60 sm:w-auto sm:px-5"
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
