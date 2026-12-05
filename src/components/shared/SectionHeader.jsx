import { cn } from '@/lib/utils'

/**
 * Section header component.
 * Width modes:
 *   - 'left' (default): max-w-2xl, left-aligned
 *   - 'center': max-w-2xl, centered
 *   - 'full': full container width, left-aligned
 * `onDark` re-tints text for sections set on the deep-blue surface.
 */
export default function SectionHeader({ eyebrow, title, body, onDark = false, align = 'left', className }) {
  const isFull = align === 'full'
  return (
    <div
      className={cn(
        isFull ? 'max-w-none' : 'max-w-2xl',
        !isFull && align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'mb-3.5 text-[13px] font-semibold uppercase tracking-[0.16em]',
            onDark ? 'text-med-green-light' : 'text-med-blue',
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'font-display text-[clamp(1.8rem,3.4vw,2.85rem)] font-semibold leading-[1.12] tracking-tight',
          onDark && 'text-white',
        )}
      >
        {title}
      </h2>
      {body && (
        <p className={cn('mt-5 max-w-[65ch] text-[17px] leading-relaxed', onDark ? 'text-white/70' : 'text-body')}>
          {body}
        </p>
      )}
    </div>
  )
}