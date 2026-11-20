import { X } from 'lucide-react'
import { type MouseEvent, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { Logo } from '@/components/site/primitives'
import { gsap, useGSAP } from '@/lib/gsap'

// Tally embed (not the /r/ share link): no Tally chrome, transparent so our
// white panel shows through (the form's text is dark, unreadable on black).
// No alignLeft: Tally's centred column reads far better on wide screens.
// No dynamicHeight: the iframe fills the screen and the form scrolls inside it.
const FORM_SRC = 'https://tally.so/embed/peoGe8?transparentBackground=1&hideTitle=0'
const PAGE_TITLE = 'Register — TEDx Hadramout Street'

/** Full-screen registration: slim bar on top, the Tally form filling the rest. */
export default function RegisterPage() {
  const root = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const [loaded, setLoaded] = useState(false)

  // The very first entry of the session has key "default". Anything else was
  // reached by an in-app navigation, so the previous entry is on this site.
  const cameFromSite = location.key !== 'default'

  const onCloseClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Let modified clicks (new tab / window) through to the plain link.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (!cameFromSite) return
    e.preventDefault()
    navigate(-1)
  }

  useEffect(() => {
    const previous = document.title
    document.title = PAGE_TITLE
    return () => {
      document.title = previous
    }
  }, [])

  // Escape closes (only while focus is on this page — keys typed inside the
  // cross-origin iframe never reach us, so it can't swallow form input).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return
      if (cameFromSite) navigate(-1)
      else navigate('/', { replace: true })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [cameFromSite, navigate])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.register-bar', { yPercent: -100, duration: 0.5, ease: 'power3.out' })
        gsap.from('.register-panel', { y: 28, autoAlpha: 0, duration: 0.6, delay: 0.08, ease: 'power3.out' })
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div
      ref={root}
      className="flex h-[100vh] flex-col overflow-hidden bg-ink text-white supports-[height:100dvh]:h-dvh"
    >
      <header className="register-bar relative z-10 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-ink px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link to="/" aria-label="TEDx Hadramout Street — home" className="flex items-center">
          <Logo size="xs" />
        </Link>
        <Link
          to="/"
          replace
          onClick={onCloseClick}
          className="group -mr-2 inline-flex h-11 items-center gap-2.5 px-2 font-mono text-xs tracking-[0.18em] text-white/70 uppercase transition-colors hover:text-white"
        >
          Close
          <span className="grid size-8 place-items-center border border-white/20 text-white transition-colors group-hover:border-white">
            <X className="size-4" aria-hidden="true" />
          </span>
        </Link>
      </header>

      <main className="register-panel relative min-h-0 flex-1 bg-white text-ink">
        <h1 className="sr-only">Register for TEDx Hadramout Street</h1>
        {!loaded && (
          <p
            className="absolute inset-0 grid place-items-center font-mono text-xs tracking-[0.18em] text-ink/55 uppercase"
            role="status"
          >
            Loading the form…
          </p>
        )}
        <iframe
          src={FORM_SRC}
          title="TEDx Hadramout Street registration"
          loading="eager"
          onLoad={() => setLoaded(true)}
          className="relative block size-full border-0"
        />
      </main>
    </div>
  )
}
