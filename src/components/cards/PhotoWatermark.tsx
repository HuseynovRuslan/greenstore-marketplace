import { Leaf } from 'lucide-react'
import { cn } from '@/lib/format'

/**
 * «GreenStore» over a listing photo, the way marketplaces mark theirs (Dec 2026, after turbo.az): the brand mark in
 * the middle, white and faint, with a soft shadow so it also reads on a light background. It never takes a click or
 * a selection, and screen readers skip it. `size="lg"`: the full-screen viewer.
 */
export function PhotoWatermark({ size = 'md', className }: { size?: 'md' | 'lg'; className?: string }) {
  return (
    <span aria-hidden className={cn('pointer-events-none absolute inset-0 flex items-center justify-center select-none', className)}>
      <span
        className={cn(
          'flex items-center gap-[0.25em] leading-none font-medium whitespace-nowrap text-white/55 text-shadow-sm text-shadow-ink/25',
          size === 'lg' ? 'text-[34px] md:text-[54px]' : 'text-[26px] md:text-[42px]',
        )}
      >
        <Leaf aria-hidden strokeWidth={1.5} className="size-[1.05em] drop-shadow-sm drop-shadow-ink/25" />
        GreenStore
      </span>
    </span>
  )
}
