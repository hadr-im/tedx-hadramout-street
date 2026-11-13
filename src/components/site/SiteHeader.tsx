import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'
import { useLocation } from 'react-router'
import { gsap, useGSAP } from '@/lib/gsap'
import { onHeroDone } from '@/lib/hero-signal'
import { Container, Logo } from './primitives'

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

export function SiteHeader() {
  const root = useRef<HTMLElement>(null)
  const isHome = useLocation().pathname === '/'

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
      <Container className="flex h-full items-center justify-between">
        <a href="/#top" className="nav-item block" aria-label="TEDx Hadramout Street — back to top">
          <Logo size="xs" />
        </a>

        <a
          href="/#register"
          onClick={(e) => {
            if (window.location.pathname !== '/') return // let the browser navigate home
            e.preventDefault()
            scrollToSection('register')
          }}
          className="nav-item inline-flex h-10 items-center gap-2.5 bg-ted px-5 font-mono text-xs tracking-[0.18em] text-white uppercase transition-colors hover:bg-white hover:text-ted"
        >
          Register <ArrowRight className="size-3.5" aria-hidden="true" />
        </a>
      </Container>
    </header>
  )
}
