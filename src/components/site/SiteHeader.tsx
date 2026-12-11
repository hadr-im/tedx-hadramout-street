import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { NAV_LINKS, SECTION_VISIBLE } from '@/data/site'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import { onHeroDone } from '@/lib/hero-signal'
import { Container, Logo } from './primitives'

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

/** Visible sections only; Register has its own button. */
const LINKS = NAV_LINKS.filter(
  (l) => l.id !== 'register' && (SECTION_VISIBLE[l.id as keyof typeof SECTION_VISIBLE] ?? true),
)

/** The section currently under the navbar, for highlighting its link. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    if (!enabled) return
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
          else setActive((cur) => (cur === e.target.id ? null : cur))
        }
      },
      // A thin band just below the navbar: whichever section crosses it is "current".
      { rootMargin: '-80px 0px -75% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [enabled])
  return active
}

export function SiteHeader() {
  const root = useRef<HTMLElement>(null)
  const isHome = useLocation().pathname === '/'
  const active = useActiveSection(isHome)

  // On the home page the bar waits for the hero entrance, then slides down and
  // its logo + button fade in. Elsewhere (or with reduced motion) it's just there.
  useGSAP(
    () => {
      if (!isHome) return
      const mm = gsap.matchMedia()
      mm.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          // Resolve elements now: the entrance is triggered later from inside the
          // hero's animation, where selector text would be scoped to the hero.
          const bar = root.current
          const items = gsap.utils.toArray<HTMLElement>('.nav-item')
          gsap.set(bar, { yPercent: -100 })
          gsap.set(items, { autoAlpha: 0, y: -8 })
          return onHeroDone(() => {
            gsap
              .timeline({ defaults: { ease: 'power3.out' } })
              .to(bar, { yPercent: 0, duration: 0.6, clearProps: 'transform' })
              .to(items, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1, clearProps: 'transform' }, '-=0.25')
          })
        },
        root,
      )
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <header ref={root} className="fixed inset-x-0 top-0 z-50 h-(--header-h) border-b border-white/10 bg-black">
      {/* Three columns: logo left, section links centred, Register right */}
      <Container className="flex h-full items-center justify-between gap-6 xl:grid xl:grid-cols-[1fr_auto_1fr]">
        <a href="/#top" className="nav-item block justify-self-start" aria-label="TEDx Hadramout Street — back to top">
          <Logo size="xs" />
        </a>

        {/* Section links: wide screens only (1280px+) — below that the bar keeps just the logo and Register */}
        <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-5 xl:gap-9">
              {LINKS.map((link) => (
                <li key={link.id} className="nav-item">
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => {
                      if (window.location.pathname !== '/') return // let the browser navigate home
                      e.preventDefault()
                      scrollToSection(link.id)
                    }}
                    aria-current={active === link.id ? 'location' : undefined}
                    className={cn(
                      'relative py-2 text-sm whitespace-nowrap transition-colors xl:text-[0.9375rem]',
                      "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-ted after:transition-transform after:duration-300 after:content-['']",
                      active === link.id
                        ? 'text-white after:scale-x-100'
                        : 'text-white/60 after:scale-x-0 hover:text-white hover:after:scale-x-100',
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
        </nav>

        <Link
            to="/register"
            className="nav-item inline-flex xl:col-start-3 xl:justify-self-end h-10 items-center gap-2.5 bg-ted px-5 font-mono text-xs tracking-[0.18em] text-white uppercase transition-colors hover:bg-white hover:text-ted"
          >
            Register <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
      </Container>
    </header>
  )
}
