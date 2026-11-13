import { isRouteErrorResponse, useRouteError } from 'react-router'

export default function ErrorPage() {
  const error = useRouteError()

  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Unknown error'

  return (
    <main className="mx-auto flex min-h-svh max-w-5xl flex-col justify-center gap-4 px-4">
      <h1 className="font-heading text-3xl font-bold tracking-tight">Something went wrong</h1>
      <p className="text-muted-foreground">{message}</p>
      <a href="/" className="underline underline-offset-4">
        Reload home page
      </a>
    </main>
  )
}
