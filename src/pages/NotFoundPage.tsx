import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Container, SplitHeadline } from '@/components/site/primitives'

export default function NotFoundPage() {
  return (
    <section className="relative isolate flex min-h-svh items-center bg-ink pt-(--header-h)">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines" aria-hidden="true" />
      <Container className="py-24">
        <p className="label-mono text-ted">Error 404</p>
        <SplitHeadline as="h1" first="Off the" second="Wave." className="mt-6" firstClassName="text-bone" />
        <p className="body-copy mt-8 max-w-[440px] text-bone/70">
          This page doesn&apos;t exist. Head back to the home page to catch up on TEDx Hadramout Street.
        </p>
        <Link
          to="/"
          className="label-mono mt-10 inline-flex items-center gap-3 bg-ted px-6 py-4 text-[0.625rem] text-cream transition-colors hover:bg-ted-deep"
        >
          Back home <ArrowRight className="size-4" />
        </Link>
      </Container>
    </section>
  )
}
