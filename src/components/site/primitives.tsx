import { type ComponentProps, type ReactNode, useId } from 'react'
import { cn } from '@/lib/utils'

/* ───────────── Layout ───────────── */

export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-[1760px] px-5 sm:px-8 lg:px-12 2xl:px-16', className)} {...props} />
}

/* ───────────── Brand ───────────── */

/** `tone="light"` is for light backgrounds: "Hadramout Street" turns black. */
type LogoProps = { size?: 'xs' | 'sm' | 'md' | 'lg'; tone?: 'dark' | 'light'; className?: string }

const logoSizes = {
  xs: { ted: 'text-[1.1rem]', name: 'text-[1.45rem]' },
  sm: { ted: 'text-[1.3rem]', name: 'text-[1.7rem]' },
  md: { ted: 'text-[1.75rem]', name: 'text-[2.15rem]' },
  lg: { ted: 'text-[2.4rem] sm:text-[3rem]', name: 'text-[2.6rem] sm:text-[3.35rem]' },
}

export function Logo({ size = 'sm', tone = 'dark', className }: LogoProps) {
  const s = logoSizes[size]
  return (
    <span className={cn('inline-flex flex-col leading-none', className)}>
      <span className={cn('font-logo font-black tracking-[-0.05em] text-ted', s.ted)} aria-hidden="true">
        TED<sup className="relative -top-[0.02em] ml-[0.03em] align-top text-[0.6em] leading-none">x</sup>
      </span>
      <span
        className={cn(
          '-mt-[0.06em] font-wordmark font-light tracking-[-0.025em]',
          tone === 'dark' ? 'text-white' : 'text-ink',
          s.name,
        )}
        aria-hidden="true"
      >
        Hadramout Street
      </span>
      <span className="sr-only">TEDx Hadramout Street</span>
    </span>
  )
}

/* ───────────── Labels & headings ───────────── */

/** Two-line display headline: first line in the base colour, second in TED red. */
export function SplitHeadline({
  first,
  second,
  as: Tag = 'h2',
  className,
  firstClassName,
}: {
  first: string
  second: string
  as?: 'h1' | 'h2'
  className?: string
  firstClassName?: string
}) {
  return (
    <Tag className={cn('display-lg font-normal', className)}>
      <span data-reveal className={cn('block', firstClassName)}>
        {first}
      </span>
      <span data-reveal className="block text-ted">
        {second}
      </span>
    </Tag>
  )
}

/* ───────────── Decorative ───────────── */

type StickerTone = 'volt' | 'cream'

export function Sticker({
  children,
  tone = 'volt',
  rotate = -4,
  className,
}: {
  children: ReactNode
  tone?: StickerTone
  rotate?: number
  className?: string
}) {
  return (
    <span
      className={cn(
        'label-mono inline-flex items-center gap-2 border border-ink px-3.5 py-2 text-[0.625rem] tracking-[0.2em] text-ink shadow-[4px_4px_0_0_#000]',
        tone === 'volt' ? 'bg-volt' : 'bg-cream',
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  )
}

/** The TEDx "X" mark drawn as two strokes. Purely decorative. */
export function XMark({ className, strokeWidth = 14 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <path d="M8 4 L92 96 M92 4 L8 96" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="square" fill="none" />
    </svg>
  )
}

/**
 * The TEDx "X" as two heavy solid red strokes with a hard offset shadow. The
 * strokes run past the box and are clipped flat at the top and bottom, like the
 * logo's "x". Animate the draw-in with DrawSVG on `.tedx-x-1` / `.tedx-x-2`.
 */
export function TedxX({
  className,
  color = '#dc0029',
  shadow = '#000',
}: {
  className?: string
  color?: string
  /** Offset shadow colour; 'none' for no shadow. */
  shadow?: string
}) {
  const clipId = `tedx-x-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const strokes = (
    <>
      <path className="tedx-x-1" d="M 4 -14 L 96 114" />
      <path className="tedx-x-2" d="M 96 -14 L 4 114" />
    </>
  )
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clipId}>
          <rect width="100" height="100" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`} fill="none" strokeWidth="27" strokeLinecap="butt">
        {shadow !== 'none' && (
          <g stroke={shadow} transform="translate(3 3)">
            {strokes}
          </g>
        )}
        <g stroke={color}>{strokes}</g>
      </g>
    </svg>
  )
}

/** Red badge: text running round a circle that slowly rotates, with the TEDx X fixed in the centre. */
export function RotatingBadge({ text = 'TEDx Hadramout Street Event', className }: { text?: string; className?: string }) {
  const id = useId()
  const r = 60
  // Both layers share a viewBox cropped tightly around the ring, centred on (100, 100).
  const viewBox = '28 28 144 144'
  return (
    <div className={cn('relative aspect-square text-ted', className)} aria-hidden="true">
      <svg viewBox={viewBox} className="absolute inset-0 size-full motion-safe:animate-[spin_24s_linear_infinite]">
        <defs>
          <path id={id} d={`M 100 100 m -${r} 0 a ${r} ${r} 0 1 1 ${2 * r} 0 a ${r} ${r} 0 1 1 -${2 * r} 0`} />
        </defs>
        <text className="fill-current font-mono uppercase" fontSize="14">
          <textPath href={`#${id}`} textLength={2 * Math.PI * r - 4} lengthAdjust="spacing">
            {/* Words joined by bullets (no spaces) so characters sit evenly round the ring */}
            {`${text.split(' ').join('•')}•`}
          </textPath>
        </text>
      </svg>
      {/* The "x" from the TEDx logo, in the logo's heavy type */}
      <svg viewBox={viewBox} className="absolute inset-0 size-full">
        <text x="100" y="120" textAnchor="middle" className="fill-current font-logo font-black" fontSize="72">
          x
        </text>
      </svg>
    </div>
  )
}

export function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}
