import { Outlet, useLocation } from 'react-router'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteHeader } from '@/components/site/SiteHeader'
import { useScrollReveals } from '@/hooks/useScrollReveals'

export default function RootLayout() {
  const { pathname } = useLocation()
  // Runs after the page has rendered (parent effects fire after children's).
  useScrollReveals(pathname)

  return (
    <>
      <a
        href="#main"
        className="label-mono sr-only z-100 bg-white px-4 py-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
