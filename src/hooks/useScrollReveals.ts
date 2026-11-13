import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

/**
 * Site-wide scroll reveal. Any element with a `data-reveal` attribute fades up
 * the first time it scrolls into view — once, never reversed. Elements that
 * enter together are revealed in a short stagger, in document order, so a
 * section's label → headline → copy → cards read as one smooth sequence.
 *
 * Mount once, in the root layout (after the page content has rendered).
 * Skipped entirely for prefers-reduced-motion.
 */
export function useScrollReveals(pageKey: string) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-reveal]')
        if (!items.length) return

        const done = { autoAlpha: 1, y: 0, clearProps: 'transform,opacity,visibility,transition' }

        // CSS transitions on transform/opacity would fight the tween, so pause them until revealed.
        gsap.set(items, { autoAlpha: 0, y: 28, transition: 'none' })

        ScrollTrigger.batch(items, {
          start: 'top 88%',
          once: true,
          interval: 0.08,
          onEnter: (batch) => {
            // A fast jump down the page sends everything it skipped in one batch. Only what is
            // actually on screen animates; the rest is shown at once, so nothing waits in a queue.
            const onScreen = batch.filter((el) => el.getBoundingClientRect().bottom > 0)
            gsap.set(batch.filter((el) => !onScreen.includes(el)), done)
            gsap.to(onScreen, { ...done, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true })
          },
        })
      })
      return () => mm.revert()
    },
    { dependencies: [pageKey], revertOnUpdate: true },
  )
}
