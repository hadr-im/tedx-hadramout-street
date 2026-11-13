import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { router } from '@/router'
import './index.css'

// A refresh starts over from the top so the intro and hero play again
// (a fresh visit to a /#section link still jumps to that section).
const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
if (nav?.type === 'reload') {
  history.scrollRestoration = 'manual'
  if (location.hash) history.replaceState(null, '', location.pathname + location.search)
  window.scrollTo(0, 0)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
