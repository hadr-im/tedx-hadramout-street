import { createBrowserRouter } from 'react-router'
import RootLayout from '@/layouts/RootLayout'
import ErrorPage from '@/pages/ErrorPage'
import HomePage from '@/pages/HomePage'

export const router = createBrowserRouter([
  // Full-screen registration form: outside RootLayout, so no site header/footer.
  {
    path: '/register',
    ErrorBoundary: ErrorPage,
    lazy: async () => ({ Component: (await import('@/pages/RegisterPage')).default }),
  },
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      // The landing page is eager so it paints without an extra network round-trip.
      { index: true, Component: HomePage },
      {
        path: '*',
        lazy: async () => ({ Component: (await import('@/pages/NotFoundPage')).default }),
      },
    ],
  },
])
